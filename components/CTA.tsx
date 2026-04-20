"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "restart none restart reset" } }
      );
      gsap.fromTo(
        btnsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.3, scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "restart none restart reset" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={sectionRef}
      data-cta-section
      style={{
        background: "var(--bg-dark)",
        padding: "120px 32px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gold gradient blob */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "350px",
          background: "radial-gradient(ellipse, rgba(201,153,58,0.14) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div ref={headRef} style={{ opacity: 0 }}>
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "24px", justifyContent: "center" }}>
            Get Started Today
          </div>
          <h2
            style={{
              fontSize: "clamp(40px, 6vw, 80px)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#fff",
              marginBottom: "20px",
            }}
          >
            Unlock Your Ideal Space.<br />
            <span style={{ color: "var(--accent)" }}>Discover, Own, Thrive.</span>
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: "520px", margin: "0 auto" }}>
            Whether you&apos;re buying your first plot or expanding your portfolio —
            SS Infra is your trusted partner in Lucknow&apos;s real estate market.
          </p>
        </div>

        <div
          ref={btnsRef}
          data-cta-buttons
          style={{ marginTop: "44px", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", opacity: 0 }}
        >
          <button className="btn-gold" onClick={() => scrollTo("#plots")}>
            Explore Properties →
          </button>
          <a href={`https://wa.me/${SITE.whatsapp}`} className="btn-ghost-white" target="_blank" rel="noopener noreferrer">
            Contact on WhatsApp
          </a>
        </div>

        <div
          style={{
            marginTop: "48px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 20px",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "100px",
          }}
        >
          <span style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(255,255,255,0.35)" }}>
            RERA Registered
          </span>
          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>
            {SITE.rera}
          </span>
        </div>
      </div>
    </section>
  );
}
