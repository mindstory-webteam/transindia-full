// src/models/Event.js
const mongoose = require("mongoose");

// Required: title + at least one image. Everything else is optional.
const eventSchema = new mongoose.Schema(
  {
    title:       { type: String, required: [true, "Title is required"], trim: true },

    images: {
      type: [String],                            // gallery image URLs (Cloudinary secure_url)
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: "At least one image is required",
      },
    },
    imagePublicIds: [{ type: String }],          // Cloudinary public_ids (for deletion)
    imageUrl:    { type: String },               // cover image (defaults to images[0])

    // ── optional ──
    date:        { type: Date },                 // start date
    endDate:     { type: Date },                 // for multi-day events
    time:        { type: String, trim: true },   // e.g. "4:00 PM – 5:30 PM"
    location:    { type: String, trim: true },   // e.g. "Online Webinar" or a city
    category:    { type: String, trim: true },   // e.g. "Webinar", "Workshop"
    description: { type: String, trim: true },
    href:        { type: String, trim: true },   // external/registration link
  },
  { timestamps: true }
);

// Expose `id`, drop `_id` / `__v` so the API response matches the frontend EventItem.
eventSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    return ret;
  },
});

module.exports = mongoose.model("Event", eventSchema);