"use client";

import Breadcrum from "@/components/Breadcrum";

/* ── Hero action buttons (Contact page only) ── */
const heroButtons = [
  {
    key: "call",
    label: "Call Us",
    href: "tel:18004258084",
    className: "hero-btn hero-btn--call",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/917510400320",
    className: "hero-btn hero-btn--whatsapp",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.56 23.37l5.78-1.52a11.36 11.36 0 0 0 5.69 1.45h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
      </svg>
    ),
  },
  {
    key: "mail",
    label: "Mail Us",
    href: "mailto:care@transindia.com",
    className: "hero-btn hero-btn--mail",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-7.47 4.67a1 1 0 0 1-1.06 0L4 8.24V6l8 5 8-5v2.24z" />
      </svg>
    ),
  },
];

export default function ContactHero() {
  return (
    <>
      <style>{CSS}</style>
      <div className="contact-hero-wrapper">
        <section
          className="contact-hero"
          style={{ background: "linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%)" }}
        >
          <div className="contact-inner">
            <div className="contact-trail-wrapper">
              <Breadcrum crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
            </div>

            <div className="contact-content">
              <h1 className="contact-title">
                We&apos;re here,
                <br />
                <span style={{ color: "#F15A40" }}>whenever you</span>{" "}
                <span style={{ color: "#20BEC6" }}>need us</span>
              </h1>
              <p className="contact-desc">
                Have a question, want expert advice, or need help with a claim? Our team
                is available 7 days a week — call, chat, or visit us.
              </p>

              {/* ── Call / WhatsApp / Mail buttons ── */}
              <div className="contact-hero-actions">
                {heroButtons.map((btn) => (
                  <a
                    key={btn.key}
                    href={btn.href}
                    className={btn.className}
                    {...(btn.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {btn.icon}
                    <span>{btn.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* ── Large-screen banner image ── */}
            <div className="contact-lg-banner">
              <img
                src="/new-banners/Transindia-Contact-Us-Banner.png"
                alt="Contact us representative"
                className="contact-lg-banner-img"
              />
            </div>

            {/* ── Small-screen banner image ── */}
            <div className="contact-sm-banner">
              <img
                src="/new-banners/Transindia-Contact-Us-Banner.png"
                alt="Contact us banner"
                className="contact-sm-banner-img"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

const CSS = `
  /* ── Wrapper: positioning context for desktop cards bar ── */
  .contact-hero-wrapper {
    position: relative;
    overflow: visible;
  }

  .contact-hero {
    background: linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%);
    position: relative;
    overflow: hidden;
    padding-top: 150px;
    padding-bottom: 75px;
    font-family: 'matterregular', sans-serif;
  }

  .contact-inner {
    max-width: 1350px;
    margin: 0 auto;
    padding: 0 32px;
    display: flex;
    align-items: center;
    min-height: 535px;
    position: relative;
    z-index: 2;
  }

  .contact-trail-wrapper {
    position: absolute;
    top: 10px;
    left: 32px;
  }

  .contact-trail-wrapper .bc-link { color: #001250 !important; }
  .contact-trail-wrapper .bc-link:hover { color: #001250 !important; opacity: 0.8; }
  .contact-trail-wrapper .bc-sep { color: #001250 !important; opacity: 0.5; }
  .contact-trail-wrapper .bc-current { color: #001250 !important; font-weight: 600; }

  .contact-content {
    flex: 0 0 52%;
    padding-bottom: 110px;
    position: relative;
    z-index: 3;
  }

  .contact-title {
    font-size: 55px;
    font-weight: 800;
    font-family: var(--font-sora), "Sora", sans-serif;
    color: #001250;
    line-height: 1.15;
    margin: 0 0 14px 0;
    letter-spacing: -0.5px;
  }

  .contact-desc {
    font-size: 15px;
    color: #001250;
    line-height: 1.72;
    max-width: 480px;
    margin: 0;
  }

  /* ── Hero action buttons ── */
  .contact-hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .hero-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 48px;
    padding: 0 22px;
    border-radius: 999px;
    font-family: var(--font-sora), "Sora", sans-serif;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    border: 1.5px solid transparent;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease;
  }
  .hero-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 18, 80, 0.15);
  }
  .hero-btn:focus-visible {
    outline: 2px solid #001250;
    outline-offset: 3px;
  }

  .hero-btn--call {
    background: #F15A40;
    color: #fff;
  }
  .hero-btn--call:hover { background: #e04a30; }

  .hero-btn--whatsapp {
    background: #25D366;
    color: #fff;
  }
  .hero-btn--whatsapp:hover { background: #1fbe5a; }

  .hero-btn--mail {
    background: #fff;
    color: #001250;
    border-color: #20BEC6;
  }
  .hero-btn--mail svg { color: #20BEC6; }
  .hero-btn--mail:hover { background: #20BEC6; color: #fff; }
  .hero-btn--mail:hover svg { color: #fff; }

  /* ── Large-screen banner: anchored to the bottom, never cropped ── */
  .contact-lg-banner {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 6%;
    width: 640px;
    max-width: 48%;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    pointer-events: none;
    z-index: 1;
    overflow: visible;
  }
  .contact-lg-banner-img {
    width: 100%;
    height: 100%;
    max-height: 100%;
    object-fit: contain;
    object-position: bottom center;
    display: block;
  }

  /* ── Responsive ── */
  @media (min-width: 1025px) {
    .contact-hero {
      padding-bottom: 0px;
    }
    .contact-inner {
      min-height: 520px;
    }
  }

  /* Wide desktops: keep the mascot from drifting too far inward */
  @media (min-width: 1500px) {
    .contact-lg-banner {
      width: 680px;
    }
  }

  /* Narrow desktops / small laptops */
  @media (min-width: 1025px) and (max-width: 1280px) {
    .contact-lg-banner {
      right: 2%;
      width: 520px;
    }
    .contact-inner {
      min-height: 470px;
    }
  }

  @media (max-width: 1024px) {
    .contact-lg-banner {
      display: none;
    }
    .contact-trail-wrapper {
      display: none;
    }
    .contact-hero {
      background: linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%);
    }
  }

  @media (max-width: 900px) {
    .contact-content {
      flex: 1;
      padding-bottom: 180px;
    }
    .contact-inner {
      min-height: auto;
    }
    .contact-title { font-size: 32px; }
  }

  /* ── Small-screen banner: hidden by default ── */
  .contact-sm-banner {
    display: none;
  }

  /* ── iPad Mini & Pro (601px–1024px): show lady image on the right ── */
  @media (min-width: 601px) and (max-width: 1024px) {
    .contact-hero {
      overflow: hidden;
      background: linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%);
    }
    .contact-content {
      max-width: 58%;
    }
    .contact-sm-banner {
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      position: absolute;
      top: 0;
      right: 30px;
      bottom: 0;
      width: 42%;
      max-width: 420px;
      pointer-events: none;
      z-index: 1;
      overflow: visible;
    }
    .contact-sm-banner-img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: contain;
      object-position: bottom right;
    }
    .hero-btn {
      height: 44px;
      padding: 0 18px;
      font-size: 14px;
    }
  }

  @media (max-width: 600px) {
    .contact-hero {
      padding-top: 100px;
      padding-bottom: 24px;
      overflow: visible;
    }
    .contact-inner {
      padding: 0 20px;
      min-height: auto;
      flex-direction: column;
      align-items: flex-start;
    }
    .contact-trail-wrapper { display: none; }
    .contact-content { padding-bottom: 16px; width: 100%; }
    .contact-title { font-size: 28px; }

    /* Three equal buttons in one row on phones */
    .contact-hero-actions {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 20px;
    }
    .hero-btn {
      height: 44px;
      padding: 0 8px;
      gap: 6px;
      font-size: 13px;
    }
    .hero-btn svg { width: 16px; height: 16px; flex-shrink: 0; }

    /* Show the small-screen banner between content and cards */
    .contact-sm-banner {
      display: block;
      width: calc(100% + 40px);
      margin-left: -20px;
      margin-right: -20px;
      margin-top: 8px;
    }
    .contact-sm-banner-img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: contain;
    }
  }
`;