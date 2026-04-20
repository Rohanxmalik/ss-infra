"use client";
import { useRef, useState } from "react";
import { SITE } from "@/lib/constants";

function FloatInput({ label, type = "text", name }: { label: string; type?: string; name: string }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative pt-6">
      <label
        className="absolute left-0 transition-all duration-200 pointer-events-none"
        style={{
          top: focused || value ? "0px" : "26px",
          fontSize: focused || value ? "9px" : "13px",
          color: focused ? "var(--primary)" : "var(--secondary)",
          letterSpacing: focused || value ? "0.2em" : "0",
          textTransform: focused || value ? "uppercase" : "none",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent border-b outline-none text-[14px] pb-3 transition-colors duration-200"
        style={{
          borderColor: focused ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.1)",
          color: "var(--primary)",
        }}
      />
    </div>
  );
}

function FloatSelect({ label, name, options }: { label: string; name: string; options: string[] }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  return (
    <div className="relative pt-6">
      <label
        className="absolute left-0 transition-all duration-200 pointer-events-none"
        style={{
          top: focused || value ? "0px" : "26px",
          fontSize: focused || value ? "9px" : "13px",
          color: focused ? "var(--primary)" : "var(--secondary)",
          letterSpacing: focused || value ? "0.2em" : "0",
          textTransform: focused || value ? "uppercase" : "none",
        }}
      >
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent border-b outline-none text-[14px] pb-3 transition-colors duration-200 cursor-pointer"
        style={{
          borderColor: focused ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.1)",
          color: value ? "var(--primary)" : "transparent",
          appearance: "none",
        }}
      >
        <option value="" />
        {options.map((o) => (
          <option key={o} value={o} style={{ color: "#0C0C0C", background: "#1E1E1E" }}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    formRef.current?.reset();
  };

  return (
    <section
      id="contact"
      className="py-28 md:py-36"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Info */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="thin-divider" />
              <span className="section-label">Contact Us</span>
            </div>
            <h2
              className="font-serif font-light leading-tight mb-8"
              style={{ fontSize: "clamp(32px, 3.5vw, 54px)", color: "var(--primary)" }}
            >
              Let's Find Your
              <br />
              <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Perfect Space</em>
            </h2>
            <p className="mb-12 leading-relaxed text-sm" style={{ color: "var(--secondary)" }}>
              Whether you're looking for your dream home or a smart investment,
              our team is here to help you every step of the way.
            </p>

            <div className="flex flex-col gap-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              {[
                { label: "Visit Us", val: SITE.address },
                { label: "Call Us", val: SITE.phone },
                { label: "Email Us", val: SITE.email },
                { label: "Office Hours", val: "Mon–Sat: 10:00 AM – 7:00 PM" },
              ].map((item) => (
                <div key={item.label} className="flex gap-6 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="section-label pt-0.5 w-20 shrink-0">{item.label}</div>
                  <div className="text-[13px] leading-relaxed" style={{ color: "var(--secondary)" }}>
                    {item.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div
            className="p-10"
            style={{
              background: "var(--surface)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <h3
              className="font-serif font-light mb-10"
              style={{ fontSize: "28px", color: "var(--primary)" }}
            >
              Send an Enquiry
            </h3>

            {submitted ? (
              <div className="text-center py-16">
                <div
                  className="w-12 h-12 mx-auto mb-5 flex items-center justify-center"
                  style={{ border: "1px solid rgba(255,255,255,0.3)" }}
                >
                  <span style={{ color: "var(--primary)", fontSize: "20px" }}>✓</span>
                </div>
                <p className="font-serif text-xl" style={{ color: "var(--primary)" }}>Thank you!</p>
                <p className="text-sm mt-2" style={{ color: "var(--secondary)" }}>We'll be in touch shortly.</p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-2 gap-6">
                  <FloatInput label="Full Name" name="name" />
                  <FloatInput label="Phone Number" name="phone" type="tel" />
                </div>
                <FloatInput label="Email Address" name="email" type="email" />
                <FloatSelect
                  label="Property Interest"
                  name="interest"
                  options={["Residential Apartment", "Luxury Villa", "Commercial Space", "Township Project", "General Enquiry"]}
                />
                <div className="relative pt-6">
                  <label
                    className="absolute left-0 top-0 text-[9px] tracking-[0.2em] uppercase"
                    style={{ color: "var(--secondary)" }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full bg-transparent border-b outline-none text-[14px] pb-3 resize-none"
                    style={{ borderColor: "rgba(255,255,255,0.1)", color: "var(--primary)" }}
                  />
                </div>
                <button type="submit" className="btn-primary w-full text-center">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
