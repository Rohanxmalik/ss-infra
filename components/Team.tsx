"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TEAM } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Team() {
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
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: cardsRef.current[0], start: "top 85%", toggleActions: "restart none restart reset" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="team"
      style={{ background: "var(--bg-alt)", padding: "100px 32px" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div ref={headRef} style={{ opacity: 0, marginBottom: "64px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
          <div>
            <div className="section-tag" style={{ marginBottom: "14px" }}>Our Team</div>
            <h2 style={{
              fontSize: "clamp(40px, 5vw, 64px)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--primary)",
            }}>
              Small but<br />
              <span style={{ color: "var(--accent)" }}>highly effective.</span>
            </h2>
          </div>
          <p style={{ fontSize: "14px", color: "var(--secondary)", lineHeight: 1.75, maxWidth: "320px" }}>
            A dedicated team of real estate professionals with deep roots in Lucknow's property market.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "28px" }}>
          {TEAM.map((member, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="card-lift"
              style={{
                background: "var(--surface)",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--border)",
                opacity: 0,
              }}
            >
              {/* Photo */}
              <div style={{ height: "280px", overflow: "hidden", position: "relative" }}>
                <img
                  src={member.image}
                  alt={member.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", transition: "transform 0.4s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                {/* Gold accent line */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "3px", background: "var(--accent)" }} />
              </div>

              {/* Info */}
              <div style={{ padding: "28px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--primary)", marginBottom: "4px" }}>
                  {member.name}
                </h3>
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "14px" }}>
                  {member.title}
                </div>
                <p style={{ fontSize: "13px", color: "var(--secondary)", lineHeight: 1.75 }}>
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
