"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LISTINGS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const PLOT_IMAGES = [
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=320&q=80&fit=crop",
];

export default function Listings() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: headRef.current, start: "top 85%", toggleActions: "restart none restart reset" } }
      );
      gsap.utils.toArray<HTMLElement>(".listing-row").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: i * 0.07, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "restart none restart reset" } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) setImgPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      ref={sectionRef}
      id="listings"
      style={{ background: "var(--bg-dark)", padding: "100px 0", position: "relative", overflow: "hidden" }}
      onMouseMove={handleMouseMove}
    >
      {/* Hover image follower */}
      {hovered !== null && (
        <div
          data-listings-hover
          style={{
            position: "absolute",
            left: imgPos.x,
            top: imgPos.y,
            transform: "translate(-50%, -50%)",
            width: "280px",
            height: "190px",
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 5,
            borderRadius: "8px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            border: "1px solid rgba(201,153,58,0.3)",
          }}
        >
          <img
            src={PLOT_IMAGES[hovered % PLOT_IMAGES.length]}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      <div data-listings-inner style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}>

        {/* Heading */}
        <div
          ref={headRef}
          style={{ opacity: 0, display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "60px", flexWrap: "wrap", gap: "20px" }}
        >
          <div>
            <div className="section-tag" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "14px" }}>Available</div>
            <h2
              style={{
                fontSize: "clamp(48px, 7vw, 96px)",
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
                color: "#fff",
              }}
            >
              Land in<br />
              <span style={{ color: "var(--accent)" }}>—Lucknow.</span>
            </h2>
          </div>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", lineHeight: 1.75, maxWidth: "280px", marginTop: "auto" }}>
            Explore our premium land inventory across Lucknow&apos;s most sought-after zones —
            residential, commercial, and agricultural.
          </p>
        </div>

        {/* Listings table */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {LISTINGS.map((item, i) => (
            <div
              key={i}
              className="listing-row"
              data-listings-row
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr auto",
                alignItems: "center",
                padding: "22px 0",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                cursor: "pointer",
                opacity: 0,
                transition: "background 0.2s",
                background: hovered === i ? "rgba(201,153,58,0.04)" : "transparent",
                borderRadius: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "clamp(14px, 1.8vw, 20px)",
                  fontWeight: 700,
                  color: hovered === i ? "var(--accent)" : "#fff",
                  transition: "color 0.2s",
                }}
              >
                {item.name}
              </span>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.38)", fontWeight: 500 }}>
                {item.location}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: hovered === i ? "var(--accent)" : "rgba(255,255,255,0.5)",
                  textAlign: "right",
                  transition: "color 0.2s",
                }}
              >
                {item.sqm}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
