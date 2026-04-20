"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VALUES } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_STATS = [
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 50, suffix: "+", label: "Plots Sold" },
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 200, suffix: "+", label: "Acres Developed" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const statsRef = useRef<HTMLDivElement[]>([]);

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
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: cardsRef.current[0], start: "top 85%", toggleActions: "restart none restart reset" },
        }
      );

      statsRef.current.forEach((el, i) => {
        if (!el) return;
        const stat = ABOUT_STATS[i];
        let tween: gsap.core.Tween | null = null;

        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.6, delay: i * 0.08, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "restart none restart reset" },
          }
        );

        const play = () => {
          if (tween) tween.kill();
          const obj = { val: 0 };
          tween = gsap.to(obj, {
            val: stat.value,
            duration: 2,
            ease: "power2.out",
            onUpdate() {
              const span = el.querySelector(".about-cval");
              if (span) span.textContent = Math.round(obj.val).toString();
            },
          });
        };

        const reset = () => {
          if (tween) { tween.kill(); tween = null; }
          const span = el.querySelector(".about-cval");
          if (span) span.textContent = "0";
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: play,
          onEnterBack: play,
          onLeaveBack: reset,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{ background: "var(--bg)", padding: "100px 32px" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header row */}
        <div
          ref={headRef}
          style={{ opacity: 0, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "28px", marginBottom: "72px" }}
        >
          <div>
            <div className="section-tag" style={{ marginBottom: "14px" }}>Our Values</div>
            <h2
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "var(--primary)",
              }}
            >
              The principles that<br />
              <span style={{ color: "var(--accent)" }}>guide each action.</span>
            </h2>
          </div>
          <p style={{ fontSize: "14px", color: "var(--secondary)", lineHeight: 1.8, maxWidth: "340px" }}>
            SS Infra has served clients across Lucknow for over 15 years by maintaining
            the highest professional standards — creating lasting value through long-term relationships.
          </p>
        </div>

        {/* Value cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {VALUES.map((val, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="card-lift"
              style={{
                background: i === 1 ? "var(--bg-dark)" : "var(--surface)",
                border: i === 1 ? "none" : "1px solid var(--border)",
                borderRadius: "16px",
                padding: "40px",
                opacity: 0,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Background number */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "20px",
                  fontSize: "120px",
                  fontWeight: 800,
                  color: i === 1 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              >
                0{i + 1}
              </div>

              {/* Icon circle */}
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background: i === 1 ? "rgba(201,153,58,0.15)" : "rgba(201,153,58,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  marginBottom: "24px",
                }}
              >
                {val.icon}
              </div>

              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: i === 1 ? "#fff" : "var(--primary)",
                  marginBottom: "12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {val.title}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: i === 1 ? "rgba(255,255,255,0.55)" : "var(--secondary)",
                  lineHeight: 1.75,
                }}
              >
                {val.desc}
              </p>

              {/* Gold accent line at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: "40px",
                  width: "40px",
                  height: "2px",
                  background: "var(--accent)",
                }}
              />
            </div>
          ))}
        </div>

        {/* Stats row below */}
        <div
          data-about-stats
          style={{
            marginTop: "64px",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {ABOUT_STATS.map((s, i) => (
            <div
              key={i}
              ref={(el) => { if (el) statsRef.current[i] = el; }}
              style={{
                padding: "32px 28px",
                borderRight: i < 3 ? "1px solid var(--border)" : "none",
                background: "var(--surface)",
                opacity: 0,
              }}
            >
              <div style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 800, color: "var(--primary)", letterSpacing: "-0.03em", lineHeight: 1, display: "flex", alignItems: "baseline", gap: "2px" }}>
                <span className="about-cval" style={{ color: "var(--accent)" }}>0</span>
                <span style={{ color: "var(--accent)", fontSize: "0.65em" }}>{s.suffix}</span>
              </div>
              <div style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--secondary)", marginTop: "8px" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
