"use client";

const ITEMS = [
  "RERA Registered",
  "Clear Title",
  "Prime Locations",
  "15+ Years Trust",
  "500+ Happy Clients",
  "End-to-End Support",
  "Lucknow's Finest",
  "Transparent Pricing",
];

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div
      data-marquee
      style={{
        background: "var(--bg-dark)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
        padding: "28px 0",
        position: "relative",
      }}
    >
      <div
        className="marquee-track"
        data-marquee-track
        style={{
          display: "flex",
          gap: "60px",
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {loop.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "60px",
              fontSize: "clamp(20px, 2.4vw, 32px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: i % 2 === 0 ? "#fff" : "var(--accent)",
              fontFamily: "Manrope, sans-serif",
            }}
          >
            {item}
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
          </div>
        ))}
      </div>
      <style jsx>{`
        .marquee-track {
          animation: marquee-scroll 42s linear infinite;
        }
        @keyframes marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
