"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PLOTS, type PlotType } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const FILTERS: ("All" | PlotType)[] = ["All", "Residential", "Commercial", "Agricultural"];

const TAG_COLORS: Record<string, { bg: string; color: string }> = {
  HOT: { bg: "#ef4444", color: "#fff" },
  NEW: { bg: "var(--accent)", color: "var(--primary)" },
  SOLD: { bg: "#6B7280", color: "#fff" },
};

export default function Properties() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [filter, setFilter] = useState<"All" | PlotType>("All");
  const [search, setSearch] = useState("");

  const filtered = PLOTS.filter((p) => {
    const matchType = filter === "All" || p.type === filter;
    const matchSearch =
      !search ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: headRef.current, start: "top 85%", toggleActions: "restart none restart reset" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const els = cardsRef.current.filter(Boolean);
    if (!els.length) return;
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", clearProps: "transform" }
    );
  }, [filtered.length]);

  return (
    <section ref={sectionRef} id="plots" style={{ background: "var(--bg)", padding: "100px 32px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div
          ref={headRef}
          data-plots-header
          style={{ opacity: 0, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", marginBottom: "48px" }}
        >
          <div>
            <div className="section-tag" style={{ marginBottom: "14px" }}>Featured Properties</div>
            <h2
              style={{
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "var(--primary)",
              }}
            >
              Ready to buy your<br />
              <span style={{ color: "var(--accent)" }}>next property?</span>
            </h2>
          </div>

          {/* Search */}
          <div
            data-plots-search
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "var(--surface)",
              border: "1.5px solid var(--border)",
              borderRadius: "8px",
              padding: "11px 16px",
              minWidth: "260px",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            <span style={{ fontSize: "15px", color: "var(--secondary)" }}>⌕</span>
            <input
              type="text"
              placeholder="Search location or name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: "13px",
                color: "var(--primary)",
                flex: 1,
                fontFamily: "Manrope, sans-serif",
                fontWeight: 500,
              }}
            />
          </div>
        </div>

        {/* Filter tabs */}
        <div data-plots-filters style={{ display: "flex", gap: "8px", marginBottom: "40px", flexWrap: "wrap" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "8px 20px",
                borderRadius: "100px",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                border: filter === f ? "none" : "1.5px solid var(--border)",
                cursor: "pointer",
                background: filter === f ? "var(--primary)" : "transparent",
                color: filter === f ? "#fff" : "var(--secondary)",
                transition: "all 0.2s",
                fontFamily: "Manrope, sans-serif",
              }}
            >
              {f}
            </button>
          ))}
          <span data-plots-count style={{ marginLeft: "auto", fontSize: "12px", color: "var(--secondary)", alignSelf: "center", fontWeight: 600 }}>
            {filtered.length} {filtered.length === 1 ? "plot" : "plots"}
          </span>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((plot, i) => (
            <div
              key={plot.id}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="card-lift"
              style={{
                background: "var(--surface)",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--border)",
                cursor: "pointer",
                opacity: 0,
              }}
            >
              {/* Image */}
              <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
                <img
                  src={plot.image}
                  alt={plot.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                {/* Overlay chips */}
                <div style={{ position: "absolute", top: "14px", left: "14px", display: "flex", gap: "6px" }}>
                  {plot.tag && (
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "100px",
                        fontSize: "9px",
                        fontWeight: 800,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        background: TAG_COLORS[plot.tag].bg,
                        color: TAG_COLORS[plot.tag].color,
                      }}
                    >
                      {plot.tag}
                    </span>
                  )}
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "100px",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      background: "rgba(12,15,26,0.7)",
                      color: "rgba(255,255,255,0.8)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    {plot.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "22px" }}>
                <div style={{ fontSize: "10px", color: "var(--secondary)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginBottom: "6px" }}>
                  {plot.ref}
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--primary)", marginBottom: "6px", letterSpacing: "-0.01em" }}>
                  {plot.name}
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "var(--secondary)", marginBottom: "16px" }}>
                  <span>📍</span>
                  <span>{plot.location}</span>
                </div>

                {/* Details row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "16px",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "11px", color: "var(--secondary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>
                      Area
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--primary)" }}>
                      {plot.sqm.toLocaleString()} m²
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "11px", color: "var(--secondary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>
                      Price
                    </div>
                    <div style={{ fontSize: "18px", fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.02em" }}>
                      {plot.price}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div style={{ marginTop: "48px", textAlign: "center" }}>
          <button
            className="btn-ghost"
            onClick={() => document.querySelector("#listings")?.scrollIntoView({ behavior: "smooth" })}
          >
            View All Listings →
          </button>
        </div>
      </div>
    </section>
  );
}
