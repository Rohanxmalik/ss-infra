"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade-in stagger — restart every time section enters view
      gsap.fromTo(
        itemsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "restart none restart reset",
          },
        }
      );

      // Counters — each restarts from 0 every time it enters view
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        const stat = STATS[i];
        let tween: gsap.core.Tween | null = null;

        const play = () => {
          if (tween) tween.kill();
          const obj = { val: 0 };
          tween = gsap.to(obj, {
            val: stat.value,
            duration: 2,
            ease: "power2.out",
            onUpdate() {
              const span = el.querySelector(".cval");
              if (span) span.textContent = Math.round(obj.val).toString();
            },
          });
        };

        const reset = () => {
          if (tween) { tween.kill(); tween = null; }
          const span = el.querySelector(".cval");
          if (span) span.textContent = "0";
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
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
      style={{
        background: "var(--bg-dark)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        data-stats-grid
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={i}
            ref={(el) => { if (el) itemsRef.current[i] = el; }}
            style={{
              padding: "52px 32px",
              borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
              opacity: 0,
            }}
          >
            <div
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: "#fff",
                display: "flex",
                alignItems: "baseline",
                gap: "2px",
              }}
            >
              <span className="cval">0</span>
              <span style={{ color: "var(--accent)", fontSize: "0.7em" }}>{stat.suffix}</span>
            </div>
            <div
              style={{
                marginTop: "8px",
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
