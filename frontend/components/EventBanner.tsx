"use client";

import { useState, useEffect, useRef } from "react";
import Breadcrum from "@/components/Breadcrum";

// ─── Viewport InView Hook ────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    let observer: MutationObserver | null = null;

    const startCounting = () => {
      const activePreloader =
        typeof document !== "undefined"
          ? document.querySelector(".ti-pre:not(.is-fading)")
          : null;

      if (activePreloader) {
        observer = new MutationObserver(() => {
          if (!document.querySelector(".ti-pre:not(.is-fading)")) {
            observer?.disconnect();
            setInView(true);
          }
        });
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["class"],
        });
        timer = setTimeout(() => {
          observer?.disconnect();
          setInView(true);
        }, 3200);
      } else {
        setInView(true);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounting();
          io.disconnect();
        }
      },
      { threshold }
    );

    io.observe(el);

    return () => {
      io.disconnect();
      observer?.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [threshold]);

  return { ref, inView };
}

// ─── Counter Component ───────────────────────────────────────────────────────
interface CounterProps {
  target: number;
  duration?: number;
  animate?: boolean;
}

function Counter({ target, duration = 2000, animate = false }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) {
      setCount(0);
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(target);
      return;
    }

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // smooth easeOutCubic curve
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = ease * target;

      if (progress < 1) {
        setCount(current);
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [animate, target, duration]);

  return <>{Math.round(count).toLocaleString("en-IN")}</>;
}

const STATS = [
  { target: 10, prefix: "", suffix: "", label: "Years of Experience" },
  { target: 20, prefix: "", suffix: "", label: "Insurer Partners" },
  { target: 250, prefix: "", suffix: "", label: "Happy Customers" },
  { target: 500, prefix: "₹", suffix: "Cr", label: "Claims Settled" },
];

export default function EventBanner() {
  const { ref: statsRef, inView } = useInView(0.1);

  return (
    <>
      <style>{CSS}</style>
      <section
        className="about-hero"
        style={{ background: "linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%)" }}
      >
        <div className="about-inner">
          <div className="about-trail-wrapper">
             <Breadcrum crumbs={[{ label: "Home", href: "/" }, { label: "Events" }]} />
          </div>

          <div className="about-content">
            <h1 className="about-title">
              Where Insurance 
              <br />
              <span style={{ color: "#F15A40" }}>Meets Innovation &</span>{" "}
              <span style={{ color: "#20BEC6" }}>Opportunity.</span>
            </h1>
            <p className="about-desc">
             From expert discussions and knowledge-sharing sessions to networking opportunities, our events bring together industry professionals, partners, and customers to learn, connect, and grow.
            </p>

            <div className="about-btns">
              <a href="#contact" className="about-btn-orange">Talk to an Expert</a>
              <a href="/careers" className="about-btn-ghost">Join Our Team</a>
            </div>
          </div>

          <div className="about-mobile-visual">
            <img src="/images/EVENTS/Main Banner.png" alt="About TransIndia" />
          </div>

          <div className="about-lg-banner">
            <img src="/images/EVENTS/Main Banner.png" alt="About TransIndia Banner" />
          </div>
        </div>

        {/* ── .contact-lg-banner  ── */}
        <div className="about-stats-bar" ref={statsRef}>
          <div className="about-stats-inner">
            {STATS.map((s) => (
              <div key={s.label} className="about-stat">
                <p className="about-stat-value">
                  {s.prefix}
                  <Counter target={s.target} animate={inView} />
                  {s.suffix}
                  <span>+</span>
                </p>
                <p className="about-stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const CSS = `
  .about-hero {
    background: linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%);
    position: relative;
    overflow: visible; 
    padding-top: 150px; 
    padding-bottom: 75px; 
    font-family: 'matterregular', sans-serif;
  }

  .about-inner {
    max-width: 1350px;
    margin: 0 auto;
    padding: 0 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 28px;
    min-height: 535px;
    position: relative;
    z-index: 2;
  }

  .about-trail-wrapper {
    position: absolute;
    top: 40px;
    left: 32px;
  }

  .about-trail-wrapper .bc-link { color: #001250 !important; }
  .about-trail-wrapper .bc-link:hover { color: #001250 !important; opacity: 0.8; }
  .about-trail-wrapper .bc-sep { color: #001250 !important; opacity: 0.5; }
  .about-trail-wrapper .bc-current { color: #001250 !important; font-weight: 600; }

  .about-content {
    position: relative;
    z-index: 10;
    flex: 0 0 52%;
    padding-bottom: 48px;
  }

  .about-title {
    font-size: 55px;
    font-weight: 800;
    color: #001250;
    line-height: 1.15;
    margin: 0 0 14px 0;
    letter-spacing: -0.5px;
  }

  .about-desc {
    font-size: 15px;
    color: #001250;
    line-height: 1.72;
    max-width: 540px;
    margin: 0 0 32px 0;
  }

  .about-btns {
    display: flex;
    gap: 14px;
    align-items: center;
    flex-wrap: wrap;
  }

  .about-btn-orange {
    background: #e84b2a;
    color: #fff;
    text-decoration: none;
    padding: 12px 26px;
    border-radius: 9px;
    font-size: 14px;
    font-weight: 700;
    transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
    display: inline-flex;
    align-items: center;
  }
  
  .about-btn-ghost {
    background: transparent;
    color: #001250;
    border: 2px solid #001250;
    text-decoration: none;
    padding: 11px 24px;
    border-radius: 9px;
    font-size: 14px;
    font-weight: 700;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
    display: inline-flex;
    align-items: center;
  }

  .about-btn-ghost:hover {
    background: #F0F7FF;
    color: #001250;
    border-color: #001250;
  }

  .about-mobile-visual {
    display: none;
  }

  .about-lg-banner {
    position: relative;
    flex: 0 0 45%;
    max-width: 600px;
    margin-left: auto;
    padding-bottom: 48px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    z-index: 2;
    pointer-events: none;
  }

  .about-lg-banner img {
    width: 100%;
    height: auto;
    max-height: 460px;
    display: block;
    object-fit: contain;
    object-position: center right;
  }

  .about-stats-bar {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translate(-50%, 50%);
    width: calc(100% - 64px);
    max-width: 1300px;
    z-index: 20;
  }

  .about-stats-inner {
    width: 100%;
    padding: 28px 40px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    text-align: center;
    gap: 20px;
    background: #fff;
    border-radius: 16px;
    box-shadow:
      0 8px 32px rgba(10, 31, 110, 0.13),
      0 2px 8px rgba(0, 0, 0, 0.07);
  }

  .about-stat + .about-stat {
    border-left: 1px solid #e8ecf4;
  }

  .about-stat-value {
    font-size: 30px;
    font-weight: bold;
    color: #001250;
    line-height: 1;
    margin-bottom: 6px;
    font-variant-numeric: tabular-nums;
  }

  .about-stat-value span {
    color: #e84b2a;
  }

  .about-stat-label {
    font-size: 13px;
    color: #6b7280;
    font-weight: 500;
  }

  /* ── Tablets / small laptops (≤1200px): adjust breadcrumb to avoid overlap ── */
  @media (max-width: 1200px) {
    .about-trail-wrapper {
      top: -10px;
    }
  }

  /* ── iPad Pro & Mini / tablets (≤1024px): side-by-side layout ── */
  @media (max-width: 1024px) {
    .about-lg-banner {
      display: none;
    }
    .about-hero {
      background: linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%);
      padding-top: 110px;
      padding-bottom: 60px;
      overflow: visible;
    }
    .about-inner {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 0;
      min-height: 400px;
      padding: 0 28px;
    }

    /* Breadcrumb */
    .about-trail-wrapper {
      display: none;
    }

    .about-content { 
      flex: 0 0 50%; 
      padding-bottom: 60px; 
      text-align: left; 
    }
    .about-title { font-size: 34px; }
    .about-desc { max-width: 100%; margin-bottom: 24px; margin-left: 0; }
    .about-btns { justify-content: flex-start; }

    .about-mobile-visual {
      display: block;
      flex: 0 0 45%;
      text-align: right;
      padding-bottom: 60px;
      margin-top: 0;
    }
    .about-mobile-visual img {
      display: inline-block;
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }

    .about-stats-bar { width: calc(100% - 48px); }

    .about-stats-inner {
      grid-template-columns: repeat(2, 1fr);
      gap: 24px 16px;
    }
    .about-stat + .about-stat { border-left: none; }
    .about-stat { border-bottom: 1px solid #e8ecf4; padding-bottom: 24px; }
    .about-stat:nth-child(3), .about-stat:nth-child(4) { border-bottom: none; padding-bottom: 0; }
    .about-stat:nth-child(even) { border-left: 1px solid #e8ecf4; padding-left: 16px; }
  }

  @media (max-width: 600px) {
    .about-hero { background: linear-gradient(180deg, #F0F8FD 0%, #E6F3FA 100%); padding-top: 100px; }
    .about-inner { 
      padding: 0 20px; 
      min-height: auto; 
      flex-direction: column; 
      align-items: flex-start;
      gap: 0;
    }
    .about-trail-wrapper { display: none; }
    .about-content {  padding-bottom: 20px; width: 100%; }
    .about-title { font-size: 26px; }
    
    .about-btns { flex-direction: column; width: 100%; }
    .about-btn-orange, .about-btn-ghost { width: 100%; justify-content: center; }

    .about-mobile-visual {
      display: block;
      width: 100%;
      text-align: center;
      margin-top: 20px;
      padding-bottom: 140px; 
    }
    .about-mobile-visual img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }

    .about-stats-bar { width: calc(100% - 32px); }
    
    .about-stats-inner {
      grid-template-columns: 1fr;
      padding: 24px 20px;
      gap: 20px;
      border-radius: 12px;
    }
    .about-stat { border-left: none !important; padding-left: 0 !important; border-bottom: 1px solid #e8ecf4; padding-bottom: 20px; }
    .about-stat:last-child { border-bottom: none; padding-bottom: 0; }
  }
`;
