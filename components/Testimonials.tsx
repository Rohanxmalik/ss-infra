"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
const TESTIMONIALS: { name: string; location: string; rating: number; text: string; avatar: string }[] = [
  { name: "Amit Verma", location: "Gomti Nagar", rating: 5, text: "SS Infra made our dream plot a reality. Excellent service and clear documentation throughout.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fit=crop" },
  { name: "Priya Singh", location: "Hazratganj", rating: 5, text: "Smooth purchase process, transparent pricing, and a prime location. Highly recommended.", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80&fit=crop" },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((v) => (v + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
    );
  }, [active]);

  const t = TESTIMONIALS[active];

  return (
    <section
      className="py-28 md:py-36"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-4xl mx-auto px-8 md:px-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="thin-divider" />
          <span className="section-label">Testimonials</span>
          <span className="thin-divider" />
        </div>
        <h2
          className="font-serif font-light mb-16"
          style={{ fontSize: "clamp(30px, 3vw, 48px)", color: "var(--primary)" }}
        >
          Words from Our{" "}
          <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Families</em>
        </h2>

        <div
          ref={cardRef}
          className="mx-auto p-12 md:p-16"
          style={{
            background: "var(--surface)",
            border: "1px solid rgba(255,255,255,0.06)",
            maxWidth: "740px",
          }}
        >
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: t.rating }).map((_, i) => (
              <span key={i} style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px" }}>★</span>
            ))}
          </div>

          <p
            className="font-serif font-light leading-relaxed mb-10"
            style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "var(--primary)", fontStyle: "italic" }}
          >
            "{t.text}"
          </p>

          <div className="flex items-center justify-center gap-4">
            <img
              src={t.avatar}
              alt={t.name}
              className="w-11 h-11 object-cover"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            />
            <div className="text-left">
              <div className="font-medium text-[14px]" style={{ color: "var(--primary)" }}>
                {t.name}
              </div>
              <div className="text-[11px] tracking-wider uppercase mt-0.5" style={{ color: "var(--secondary)" }}>
                {t.location}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300 border-none cursor-pointer"
              style={{
                width: i === active ? "28px" : "6px",
                height: "2px",
                background: i === active ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
