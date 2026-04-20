"use client";
import { useState, useEffect, useRef } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import gsap from "gsap";

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  // Scroll state + hide/show on scroll direction
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (navRef.current) {
        if (y > lastScrollY.current && y > 200) {
          gsap.to(navRef.current, { y: -110, duration: 0.4, ease: "power3.out" });
        } else {
          gsap.to(navRef.current, { y: 0, duration: 0.4, ease: "power3.out" });
        }
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Entrance animation
  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, delay: 0.2, ease: "power3.out" }
    );
  }, []);

  const handleClick = (href: string) => {
    setActive(href);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const onDark = !scrolled;

  return (
    <>
      {/* Desktop nav */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 hidden md:block"
        style={{ willChange: "transform" }}
      >
        <div
          style={{
            margin: scrolled ? "14px 24px 0" : "22px 32px 0",
            padding: scrolled ? "10px 14px 10px 22px" : "14px 18px 14px 26px",
            borderRadius: "100px",
            background: scrolled ? "rgba(12,15,26,0.72)" : "rgba(12,15,26,0.32)",
            border: `1px solid ${scrolled ? "rgba(201,153,58,0.22)" : "rgba(255,255,255,0.08)"}`,
            backdropFilter: "blur(20px) saturate(140%)",
            WebkitBackdropFilter: "blur(20px) saturate(140%)",
            boxShadow: scrolled ? "0 10px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(201,153,58,0.06)" : "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            transition: "margin 0.4s ease, padding 0.4s ease, background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
          }}
        >
          {/* Logo — refined real-estate monogram */}
          <button
            onClick={() => handleClick("#home")}
            className="border-none bg-transparent cursor-pointer flex items-center"
            style={{ padding: "2px 6px", gap: "12px" }}
          >
            {/* Serif monogram mark */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1.5px solid rgba(201,153,58,0.55)",
                background: "radial-gradient(circle at 30% 30%, rgba(201,153,58,0.18), rgba(201,153,58,0.04))",
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                fontWeight: 600,
                color: "var(--accent)",
                letterSpacing: "-0.04em",
                lineHeight: 1,
                paddingBottom: "2px",
              }}
            >
              S<span style={{ opacity: 0.85, marginLeft: "-3px" }}>s</span>
            </span>

            {/* Gold vertical divider */}
            <span
              aria-hidden
              style={{
                width: "1px",
                height: "28px",
                background: "linear-gradient(to bottom, transparent, rgba(201,153,58,0.55), transparent)",
              }}
            />

            {/* Wordmark */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.24em",
                  color: "#fff",
                  fontFamily: "Manrope, sans-serif",
                }}
              >
                SS INFRA
              </span>
              <span
                style={{
                  fontSize: "7.5px",
                  fontWeight: 600,
                  letterSpacing: "0.32em",
                  color: "rgba(201,153,58,0.75)",
                  marginTop: "5px",
                  textTransform: "uppercase",
                }}
              >
                Developers · Est. 2009
              </span>
            </div>
          </button>

          {/* Center nav links */}
          <div className="flex items-center" style={{ gap: "4px" }}>
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="relative border-none bg-transparent cursor-pointer"
                  style={{
                    padding: "10px 16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.58)",
                    transition: "color 0.25s ease",
                    fontFamily: "Manrope, sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.58)";
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      style={{
                        position: "absolute",
                        left: "50%",
                        bottom: "3px",
                        transform: "translateX(-50%)",
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        background: "var(--accent)",
                        boxShadow: "0 0 10px rgba(201,153,58,0.8)",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#0C0F1A",
              background: "linear-gradient(135deg, var(--accent) 0%, #D4A94B 100%)",
              borderRadius: "100px",
              textDecoration: "none",
              boxShadow: "0 6px 20px rgba(201,153,58,0.3)",
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
              fontFamily: "Manrope, sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 10px 28px rgba(201,153,58,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 6px 20px rgba(201,153,58,0.3)";
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#0C0F1A",
                boxShadow: "0 0 0 3px rgba(12,15,26,0.15)",
              }}
            />
            Enquire
          </a>
        </div>
      </nav>

      {/* Mobile nav bar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 md:hidden"
        style={{
          padding: "14px 16px 0",
        }}
      >
        <div
          style={{
            padding: "10px 14px 10px 18px",
            borderRadius: "100px",
            background: scrolled || menuOpen ? "rgba(12,15,26,0.85)" : "rgba(12,15,26,0.4)",
            border: `1px solid ${scrolled || menuOpen ? "rgba(201,153,58,0.22)" : "rgba(255,255,255,0.08)"}`,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "background 0.3s ease, border-color 0.3s ease",
          }}
        >
          <button
            onClick={() => handleClick("#home")}
            className="border-none bg-transparent cursor-pointer flex items-center"
            style={{ gap: "10px" }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                border: "1.5px solid rgba(201,153,58,0.55)",
                background: "radial-gradient(circle at 30% 30%, rgba(201,153,58,0.18), rgba(201,153,58,0.04))",
                fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--accent)",
                letterSpacing: "-0.04em",
                lineHeight: 1,
                paddingBottom: "2px",
              }}
            >
              S<span style={{ opacity: 0.85, marginLeft: "-2px" }}>s</span>
            </span>
            <span style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.24em", color: "#fff", fontFamily: "Manrope, sans-serif" }}>
              SS INFRA
            </span>
          </button>

          <button
            className="border-none bg-transparent cursor-pointer flex flex-col gap-1.5"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ padding: "8px" }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "20px",
                  height: "1.5px",
                  background: "#fff",
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? i === 0 ? "rotate(45deg) translate(4px, 4px)"
                    : i === 1 ? "scaleX(0)"
                    : "rotate(-45deg) translate(4px, -4px)"
                    : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col justify-center px-8 gap-5"
        style={{
          background: "var(--bg-dark)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-20px)",
          transition: "opacity 0.35s ease, transform 0.35s ease",
        }}
      >
        {NAV_LINKS.map((link, i) => (
          <button
            key={link.href}
            onClick={() => handleClick(link.href)}
            className="text-left border-none bg-transparent cursor-pointer"
            style={{
              fontSize: "clamp(30px, 8vw, 48px)",
              fontWeight: 800,
              color: active === link.href ? "var(--accent)" : "rgba(255,255,255,0.85)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              paddingBottom: "14px",
              borderBottom: i < NAV_LINKS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
              transition: "color 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.15em" }}>
              0{i + 1}
            </span>
            {link.label}
          </button>
        ))}
        <a
          href={`tel:${SITE.phone}`}
          className="btn-gold"
          style={{ marginTop: "20px", alignSelf: "flex-start" }}
        >
          {SITE.phone} →
        </a>
      </div>
    </>
  );
}
