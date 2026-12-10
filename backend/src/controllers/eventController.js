// src/controllers/eventController.js
const Event = require("../models/Event");
const cloudinary = require("../config/cloudinary");

// multer-storage-cloudinary puts the secure_url on file.path and the
// public_id on file.filename. Normalise both here.
const mapFiles = (files = []) =>
  files.map((f) => ({
    url: f.path || f.secure_url,
    public_id: f.filename || f.public_id,
  }));

const destroyMany = (publicIds = []) =>
  Promise.all(
    publicIds
      .filter(Boolean)
      .map((id) => cloudinary.uploader.destroy(id).catch(() => null))
  );

// Everything except title + images is optional.
const OPTIONAL_FIELDS = ["date", "endDate", "time", "location", "category", "description", "href"];

// Empty form values ("" / "null" / "undefined") become undefined, so optional
// fields can be left blank on create and cleared on edit.
const clean = (v) => {
  if (v === undefined || v === null) return undefined;
  const s = String(v).trim();
  return s === "" || s === "null" || s === "undefined" ? undefined : s;
};

const parseIds = (raw) => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map(String).map((s) => s.trim()).filter(Boolean);
  return String(raw).split(",").map((s) => s.trim()).filter(Boolean);
};

// ── GET /api/events ────────────────────────────────────────────────
// Optional query: ?category=Webinar  ?scope=upcoming|past
// Dated events come first (soonest first); undated events go last, newest first.
exports.getEvents = async (req, res, next) => {
  try {
    const { category, scope } = req.query;
    const query = {};

    if (category && category !== "all") query.category = category;

    if (scope === "upcoming" || scope === "past") {
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      query.date = scope === "upcoming" ? { $gte: startOfToday } : { $lt: startOfToday };
    }

    const found = await Event.find(query).sort({ date: 1, createdAt: -1 });
    const events = [...found.filter((e) => e.date), ...found.filter((e) => !e.date)];

    res.json({ success: true, count: events.length, data: events });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/events/:id ────────────────────────────────────────────
exports.getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    res.json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/events ───────────────────────────────────────────────
// multipart/form-data: text fields + image files under the "images" field.
// Required: title + at least one image.
exports.createEvent = async (req, res, next) => {
  const uploaded = mapFiles(req.files);
  const uploadedIds = uploaded.map((u) => u.public_id);

  try {
    const title = clean(req.body.title);
    if (!title || !uploaded.length) {
      await destroyMany(uploadedIds); // don't leave orphan uploads in Cloudinary
      return res.status(400).json({
        success: false,
        message: !title ? "Title is required" : "At least one image is required",
      });
    }

    const images = uploaded.map((u) => u.url);
    const data = {
      title,
      images,
      imagePublicIds: uploadedIds,
      imageUrl: images[0], // cover defaults to the first uploaded image
    };

    OPTIONAL_FIELDS.forEach((f) => {
      const v = clean(req.body[f]);
      if (v !== undefined) data[f] = v;
    });

    const event = await Event.create(data);
    res.status(201).json({ success: true, data: event });
  } catch (err) {
    await destroyMany(uploadedIds);
    next(err);
  }
};

// ── PUT /api/events/:id ────────────────────────────────────────────
// Updates text fields, can append OR replace gallery images, and can
// remove specific images. The event must still have at least one image.
//   replaceImages=true            → delete all existing, use the new uploads
//   removeImageIds=id1,id2        → remove these Cloudinary public_ids
//   (new "images" files)          → appended unless replaceImages=true
// Sending an optional field as "" clears it.
exports.updateEvent = async (req, res, next) => {
  const uploaded = mapFiles(req.files);
  const uploadedIds = uploaded.map((u) => u.public_id);

  const fail = async (status, message) => {
    await destroyMany(uploadedIds);
    return res.status(status).json({ success: false, message });
  };

  try {
    const event = await Event.findById(req.params.id);
    if (!event) return fail(404, "Event not found");

    // 1) text fields — only touch the ones actually sent
    if (req.body.title !== undefined) {
      const title = clean(req.body.title);
      if (!title) return fail(400, "Title is required");
      event.title = title;
    }
    OPTIONAL_FIELDS.forEach((f) => {
      if (req.body[f] !== undefined) event[f] = clean(req.body[f]);
    });

    // 2) work out the final gallery BEFORE deleting anything from Cloudinary
    const replace = String(req.body.replaceImages) === "true" && uploaded.length > 0;
    const removeSet = new Set(parseIds(req.body.removeImageIds));

    const keepUrls = [];
    const keepIds = [];
    const dropIds = [];

    (event.images || []).forEach((url, i) => {
      const pid = event.imagePublicIds?.[i];
      if (replace || (pid && removeSet.has(pid))) {
        if (pid) dropIds.push(pid);
      } else {
        keepUrls.push(url);
        keepIds.push(pid);
      }
    });

    const finalUrls = [...keepUrls, ...uploaded.map((u) => u.url)];
    const finalIds = [...keepIds, ...uploadedIds];

    if (!finalUrls.length) return fail(400, "An event needs at least one image");

    event.images = finalUrls;
    event.imagePublicIds = finalIds;

    // 3) keep the cover image valid
    if (!event.imageUrl || !finalUrls.includes(event.imageUrl)) {
      event.imageUrl = finalUrls[0];
    }

    await event.save();

    // 4) only now remove the dropped images from Cloudinary
    await destroyMany(dropIds);

    res.json({ success: true, data: event });
  } catch (err) {
    await destroyMany(uploadedIds);
    next(err);
  }
};

// ── DELETE /api/events/:id ─────────────────────────────────────────
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });

    await destroyMany(event.imagePublicIds); // clean up Cloudinary
    await event.deleteOne();

    res.json({ success: true, message: "Event deleted" });
  } catch (err) {
    next(err);
  }
};