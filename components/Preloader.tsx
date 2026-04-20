"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const IMAGES_TO_PRELOAD = [
  // Property cards
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80&fit=crop",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80&fit=crop",
  "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=80&fit=crop",
  // Team photos
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&q=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&q=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&q=80&fit=crop&crop=face",
  // Listings hover previews
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=320&q=80&fit=crop",
  "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=320&q=80&fit=crop",
];

const MIN_DISPLAY_MS = 1400;

export default function Preloader({ onDone }: { onDone: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const startedAt = Date.now();
    let loaded = 0;
    const total = IMAGES_TO_PRELOAD.length;
    const display = { val: 0 };
    let tween: gsap.core.Tween | null = null;

    const render = () => {
      const v = Math.round(display.val);
      if (countRef.current) countRef.current.textContent = v.toString().padStart(2, "0");
      if (barRef.current) barRef.current.style.width = v + "%";
    };

    const advance = () => {
      loaded++;
      const target = Math.round((loaded / total) * 100);
      tween?.kill();
      tween = gsap.to(display, {
        val: target,
        duration: 0.45,
        ease: "power2.out",
        onUpdate: render,
        onComplete: () => {
          if (loaded >= total) {
            const elapsed = Date.now() - startedAt;
            const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
            setTimeout(() => setReady(true), wait);
          }
        },
      });
    };

    IMAGES_TO_PRELOAD.forEach((src) => {
      const img = new window.Image();
      img.onload = advance;
      img.onerror = advance;
      img.src = src;
    });

    const intro = gsap.timeline();
    intro.fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" })
      .fromTo(dotsRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, "-=0.4");

    // Safety fallback — never hang longer than 6s
    const failSafe = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(failSafe);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to([titleRef.current, dotsRef.current, countRef.current?.parentElement ?? null, barRef.current?.parentElement ?? null], {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power2.in",
      stagger: 0.05,
    }).to(
      containerRef.current,
      { yPercent: -100, duration: 1.1, ease: "power4.inOut" },
      "-=0.2"
    );
  }, [ready, onDone]);

  return (
    <div ref={containerRef} className="preloader">
      <div style={{ width: "90%", maxWidth: "520px", padding: "0 32px", textAlign: "left" }}>
        {/* Dotted grid top */}
        <div
          ref={dotsRef}
          style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "56px", opacity: 0 }}
        >
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
          <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.3em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
            Loading Experience
          </span>
        </div>

        {/* Brand */}
        <div ref={titleRef} style={{ opacity: 0 }}>
          <div style={{ fontSize: "clamp(44px, 8vw, 80px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", lineHeight: 0.95 }}>
            SS INFRA
          </div>
          <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.24em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginTop: "10px" }}>
            Developers &mdash; Lucknow
          </div>
        </div>

        {/* Counter + bar */}
        <div style={{ marginTop: "72px" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "14px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase" }}>
              Progress
            </span>
            <div style={{ fontFamily: "Manrope, sans-serif", fontSize: "48px", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>
              <span ref={countRef}>00</span>
              <span style={{ color: "var(--accent)", fontSize: "0.65em" }}>%</span>
            </div>
          </div>
          <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", overflow: "hidden", position: "relative" }}>
            <div ref={barRef} style={{ height: "100%", background: "var(--accent)", width: "0%", boxShadow: "0 0 12px rgba(201,153,58,0.6)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
