"use client";
import { useState } from "react";
import { SITE, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    setName(""); setPhone(""); setEmail(""); setMessage("");
  };

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid rgba(255,255,255,0.12)",
    outline: "none",
    color: "#fff",
    fontSize: "13px",
    paddingBottom: "9px",
    fontFamily: "Manrope, sans-serif",
    fontWeight: 500,
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "9px",
    textTransform: "uppercase",
    letterSpacing: "0.16em",
    color: "rgba(255,255,255,0.3)",
    marginBottom: "9px",
    fontWeight: 700,
  };

  return (
    <footer id="contact" style={{ background: "var(--bg-dark)", color: "#fff" }}>

      {/* Main footer content */}
      <div data-footer-top style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "80px 32px" }}>
        <div
          data-footer-main
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
        >
          {/* Left — contact info */}
          <div>
            <div className="section-tag" style={{ color: "rgba(255,255,255,0.35)", marginBottom: "24px" }}>
              Get In Touch
            </div>
            <h2
              style={{
                fontSize: "clamp(36px, 4.5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: "#fff",
                marginBottom: "24px",
              }}
            >
              Find your<br />
              perfect<br />
              <span style={{ color: "var(--accent)" }}>—plot.</span>
            </h2>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.38)", lineHeight: 1.8, maxWidth: "320px", marginBottom: "36px" }}>
              Whether you&apos;re looking for a residential plot, commercial land, or
              agricultural investment — our team guides you every step of the way.
            </p>

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {[
                { label: "Visit Us", val: SITE.addressFull },
                { label: "Call Us", val: SITE.phone },
                { label: "Email", val: SITE.email },
                { label: "Hours", val: "Mon – Sat: 10:00 AM – 7:00 PM" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: "20px" }}>
                  <span style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(255,255,255,0.25)", paddingTop: "2px", width: "48px", flexShrink: 0, fontWeight: 700 }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.55, fontWeight: 500 }}>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Enquiry form */}
          <div
            data-footer-form
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              padding: "40px",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>
              Send an Enquiry
            </h3>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", marginBottom: "32px" }}>
              We&apos;ll get back to you within 24 hours.
            </p>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "48px 0" }}>
                <div style={{ fontSize: "40px", marginBottom: "14px" }}>✓</div>
                <p style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>Thank you!</p>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: "6px" }}>
                  We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <div>
                    <label style={labelStyle}>Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ ...inputStyle, resize: "none" }}
                  />
                </div>
                <button type="submit" className="btn-gold" style={{ width: "100%", justifyContent: "center" }}>
                  Submit Enquiry →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer nav columns */}
      <div data-footer-bottom style={{ padding: "64px 32px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        <div data-footer-cols style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "48px", marginBottom: "60px" }}>

          {/* Col 1: Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
              <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--accent)", letterSpacing: "0.1em" }}>SS</span>
              <span style={{ fontSize: "18px", fontWeight: 800, color: "#fff", letterSpacing: "0.1em" }}>INFRA</span>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.38)", lineHeight: 1.75, maxWidth: "240px", marginBottom: "24px" }}>
              {SITE.tagline}
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: "10px" }}>
              {["IG", "LI"].map((s) => (
                <a
                  key={s}
                  href="#"
                  style={{
                    width: "34px",
                    height: "34px",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "9px",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.45)",
                    textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <div style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", marginBottom: "20px" }}>
              Navigation
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.5)",
                    textAlign: "left",
                    padding: 0,
                    fontFamily: "Manrope, sans-serif",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#fff")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)")}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Contact */}
          <div>
            <div style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.18em", color: "rgba(255,255,255,0.25)", marginBottom: "20px" }}>
              Contact
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <a href={`tel:${SITE.phone}`} style={{ fontSize: "14px", fontWeight: 700, color: "#fff", textDecoration: "none" }}>
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} style={{ fontSize: "13px", color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>
                {SITE.email}
              </a>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.38)", lineHeight: 1.6 }}>
                {SITE.addressFull}
              </p>
            </div>
          </div>
        </div>

        {/* Large phone display */}
        <div style={{ textAlign: "center", padding: "40px 0", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <a
            href={`tel:${SITE.phone}`}
            style={{ display: "block", fontSize: "clamp(24px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.03em", color: "#fff", textDecoration: "none", lineHeight: 1.1 }}
          >
            {SITE.phone}
          </a>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)", marginTop: "8px", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>
            Call us Mon – Sat, 10 AM – 7 PM
          </p>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.22)", fontWeight: 500 }}>
            © {new Date().getFullYear()} SS Infra Developers. All Rights Reserved.
          </span>
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.18)" }}>RERA: {SITE.rera}</span>
          <button
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "Manrope, sans-serif", transition: "color 0.2s" }}
            onClick={() => scrollTo("#home")}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#fff")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.35)")}
          >
            ↑ Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
