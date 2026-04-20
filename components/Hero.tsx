"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { SITE } from "@/lib/constants";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

const FILTERS = ["Plots", "Commercial", "Agricultural"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(metaRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" })
      .fromTo(tagRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
      .fromTo(headRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=0.35")
      .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.55")
      .fromTo(btnsRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.45");
  }, []);

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{
        minHeight: "100vh",
        background: "var(--bg-dark)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* 3D scene background */}
      <ThreeScene />

      {/* Gradient overlays */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(12,15,26,0.55) 0%, rgba(12,15,26,0.25) 40%, rgba(12,15,26,0.75) 80%, rgba(12,15,26,0.95) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Top meta — quality tags left, address right */}
      <div
        ref={metaRef}
        data-hero-meta
        style={{
          position: "absolute",
          top: "130px",
          left: 0,
          right: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "0 48px",
          opacity: 0,
        }}
      >
        <div data-quality-tags style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          {["Quality //", "Location //", "Investment"].map((line) => (
            <span key={line} style={{ fontSize: "10px", color: "rgba(255,255,255,0.38)", letterSpacing: "0.1em", fontWeight: 600 }}>
              {line}
            </span>
          ))}
        </div>
        <div data-hero-address style={{ textAlign: "right" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>
            Est. {SITE.established}
          </div>
          <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.25)", marginTop: "3px", maxWidth: "180px", lineHeight: 1.5, textAlign: "right" }}>
            {SITE.address}
          </div>
        </div>
      </div>

      {/* Hero content — center */}
      <div
        data-hero-content
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 40px",
          width: "100%",
        }}
      >
        {/* Section tag */}
        <div ref={tagRef} style={{ marginBottom: "20px", opacity: 0 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}
          >
            <span style={{ width: "28px", height: "1.5px", background: "var(--accent)", display: "inline-block" }} />
            Premium Real Estate · Since {SITE.established}
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headRef}
          data-hero-headline
          style={{
            fontSize: "clamp(52px, 7.5vw, 108px)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: "#fff",
            maxWidth: "900px",
            opacity: 0,
          }}
        >
          Unlock Your<br />
          Ideal Space<br />
          <span style={{ color: "var(--accent)" }}>in Lucknow.</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subRef}
          data-hero-sub
          style={{
            marginTop: "24px",
            fontSize: "16px",
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.75,
            maxWidth: "480px",
            fontWeight: 400,
            opacity: 0,
          }}
        >
          Discover premium plots. Own with confidence.<br />
          Thrive for generations. RERA registered, clear titles.
        </p>

        {/* CTAs */}
        <div
          ref={btnsRef}
          style={{ marginTop: "36px", display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap", opacity: 0 }}
        >
          <button className="btn-gold" onClick={() => scrollTo("#plots")}>
            Explore Properties →
          </button>
          <a
            href={`tel:${SITE.phone}`}
            className="btn-ghost-white"
          >
            Call Us Now
          </a>
        </div>

        {/* Floating info cards */}
        <div data-hero-cards style={{ marginTop: "60px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
          {[
            { label: "Featured Plot", title: "Sunrise Estate", sub: "Gomti Nagar", val: "2,400 m²" },
            { label: "Starting At", title: "₹49 L / plot", sub: "Residential", val: null },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                background: "rgba(12,15,26,0.75)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px",
                padding: "16px 22px",
                minWidth: "160px",
              }}
            >
              <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.38)", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "5px" }}>
                {card.label}
              </div>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{card.title}</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>{card.sub}</div>
              {card.val && (
                <div style={{ marginTop: "10px", fontSize: "22px", fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.02em" }}>
                  {card.val}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        data-hero-bottom
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px 24px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        {/* Social */}
        <div style={{ display: "flex", gap: "10px" }}>
          {["IG", "LI"].map((s) => (
            <a
              key={s}
              href="#"
              style={{
                width: "32px",
                height: "32px",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
                fontWeight: 700,
                color: "rgba(255,255,255,0.55)",
                textDecoration: "none",
                letterSpacing: "0.05em",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.18)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.55)"; }}
            >
              {s}
            </a>
          ))}
        </div>

        {/* Filter tabs */}
        <div
          data-hero-filters
          style={{
            display: "flex",
            gap: "4px",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "100px",
            padding: "4px",
            backdropFilter: "blur(12px)",
          }}
        >
          {FILTERS.map((f, i) => (
            <button
              key={f}
              onClick={() => setActiveFilter(i)}
              style={{
                padding: "6px 16px",
                borderRadius: "100px",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                border: "none",
                cursor: "pointer",
                background: activeFilter === i ? "var(--accent)" : "transparent",
                color: activeFilter === i ? "var(--primary)" : "rgba(255,255,255,0.5)",
                transition: "all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Scroll indicator */}
        <div data-hero-scroll style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", fontWeight: 600 }}>
            Scroll
          </span>
          <button
            onClick={() => scrollTo("#stats")}
            style={{
              width: "30px",
              height: "30px",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "11px",
              background: "transparent",
              cursor: "pointer",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            ↓
          </button>
        </div>
      </div>
    </section>
  );
}
