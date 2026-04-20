"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: headRef.current, start: "top 85%", toggleActions: "restart none restart reset" } }
      );
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: cardsRef.current[0], start: "top 85%", toggleActions: "restart none restart reset" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ background: "var(--bg-dark)", padding: "100px 32px" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div
          ref={headRef}
          style={{ opacity: 0, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "28px", marginBottom: "72px" }}
        >
          <div>
            <div className="section-tag" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "14px" }}>What We Do</div>
            <h2
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#fff",
              }}
            >
              What we<br />
              <span style={{ color: "var(--accent)" }}>do best.</span>
            </h2>
          </div>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.45)", lineHeight: 1.8, maxWidth: "320px" }}>
            Comprehensive real estate solutions designed to meet every client need —
            from first enquiry to successful registry.
          </p>
        </div>

        {/* Service cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {SERVICES.map((service, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              style={{
                background: "var(--bg-dark)",
                padding: "44px 36px",
                opacity: 0,
                transition: "background 0.25s",
                cursor: "default",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,153,58,0.06)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg-dark)")}
            >
              {/* Icon */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "rgba(201,153,58,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "26px",
                  marginBottom: "24px",
                  border: "1px solid rgba(201,153,58,0.2)",
                }}
              >
                {service.icon}
              </div>

              {/* Number */}
              <div style={{ fontSize: "10px", color: "rgba(201,153,58,0.5)", fontWeight: 700, letterSpacing: "0.15em", marginBottom: "10px" }}>
                0{i + 1}
              </div>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.75,
                }}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
