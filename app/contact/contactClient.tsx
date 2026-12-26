"use client";

import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const topics = [
  "Catalog & product data operations",
  "Marketplace operations",
  "E-commerce back-office management",
  "Product data cleanup",
  "High-SKU catalog scaling",
  "Bulk product uploads",
  "Image processing",
  "Pricing & packages",
  "Partnership or reseller inquiry",
  "Other",
];

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 16 16" style={{ width: 14, height: 14 }} fill="none">
        <path d="M2 4l6 5 6-5M2 4h12v9H2V4z" stroke="#2D6A4F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Email",
      value: (
    <a
      href="mailto:info@professionalits.com"
      style={{
        color: "#000",
        textDecoration: "none",
      }}
    >
      info@professionalits.com
    </a>
  ),
    sub: "General inquiries & sales",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" style={{ width: 14, height: 14 }} fill="none">
        <path d="M3 3.5c0 5.523 4.477 10 10 10l1-2.5-2.5-1-.75 1.5A8.5 8.5 0 014.5 4.25L6 3.5 5 1 3 2l-.001 1.5z" stroke="#2D6A4F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Phone — US",
    value: "+1 (732) 924-9050",
    sub: "Mon–Fri, 9am–6pm EST",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" style={{ width: 14, height: 14 }} fill="none">
        <path d="M3 3.5c0 5.523 4.477 10 10 10l1-2.5-2.5-1-.75 1.5A8.5 8.5 0 014.5 4.25L6 3.5 5 1 3 2l-.001 1.5z" stroke="#2D6A4F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Phone — India",
    value: "+91 98110 18501",
    sub: "Mon–Sat, 9am–7pm IST",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" style={{ width: 14, height: 14 }} fill="none">
        <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 8.5 4.5 8.5s4.5-5 4.5-8.5c0-2.485-2.015-4.5-4.5-4.5zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" stroke="#2D6A4F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Office Address",
    value: "",
  },
];

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "0.5px solid #D5C9B0",
  borderRadius: "4px",
  fontSize: "13px",
  color: "#1C1C1C",
  background: "#FFFFFF",
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box" as const,
};

const labelStyle = {
  display: "block" as const,
  fontSize: "11px",
  fontWeight: 500,
  color: "#555550",
  marginBottom: "6px",
  letterSpacing: "0.3px",
};

const emptyForm = { name: "", email: "", topic: "", message: "", hearAbout: "", hearAboutOther: "" };

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && !captchaVerified) {
      setError("Please complete the CAPTCHA verification.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const payload = { ...form };
      if (payload.hearAbout === "Other" && payload.hearAboutOther.trim()) {
        payload.hearAbout = payload.hearAboutOther.trim();
      }
      delete (payload as { hearAboutOther?: string }).hearAboutOther;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        window.gtag?.("event", "contact_form_submit");
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Submit error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ fontFamily: "var(--font-sans)", background: "#FDFAF5", minHeight: "100vh" }}>
        <style>{`
          .contact-submitted { padding: 80px 32px; }
          @media (max-width: 768px) {
            .contact-submitted { padding: 48px 20px; }
            .contact-submitted h1 { font-size: 22px !important; }
            .contact-submitted-btns { flex-direction: column; }
            .contact-submitted-btns a { text-align: center; }
          }
        `}</style>
        <Navbar />
        <div className="contact-submitted" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#E8F5EE", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
            <svg viewBox="0 0 24 24" style={{ width: "24px", height: "24px" }} fill="none">
              <path d="M5 12L10 17L19 7" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "28px", fontWeight: 500, color: "#1C1C1C", marginBottom: "12px" }}>
            Message received.
          </h1>
          <p style={{ fontSize: "14px", color: "#555550", lineHeight: 1.7, maxWidth: "420px", marginBottom: "32px" }}>
            Thanks for reaching out. We&apos;ll review your message and get back to you within 4 hours on business days.
          </p>
          <div className="contact-submitted-btns" style={{ display: "flex", gap: "12px" }}>
            <Link href="/" style={{ background: "#2D6A4F", color: "#fff", padding: "12px 24px", borderRadius: "4px", fontSize: "13px", fontWeight: 500, textDecoration: "none" }}>
              Back to home
            </Link>
            <Link href="/audit" style={{ border: "0.5px solid #D5C9B0", color: "#555550", padding: "12px 24px", borderRadius: "4px", fontSize: "13px", textDecoration: "none" }}>
              Get free audit
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "var(--font-sans)", background: "#FDFAF5", color: "#1C1C1C" }}>
      <style>{`
        .contact-hero { padding: 48px 32px 40px; }
        .contact-hero h1 { font-size: 34px; }
        .contact-main { display: grid; grid-template-columns: 1fr 360px; }
        .contact-form { padding: 40px 40px 56px; border-right: 0.5px solid #D5C9B0; }
        .contact-sidebar { padding: 32px 24px; background: #FDFAF5; }
        .roi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

        @media (max-width: 880px) {
          .roi-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 768px) {
          .contact-hero { padding: 28px 20px 24px; }
          .contact-hero h1 { font-size: 26px !important; }
          .contact-main { grid-template-columns: 1fr; }
          .contact-form { padding: 28px 20px 40px; border-right: none; border-bottom: 0.5px solid #D5C9B0; }
          .contact-sidebar { padding: 28px 20px; }
          .contact-submit-row { flex-direction: column; align-items: stretch !important; }
          .contact-submit-row button { width: 100%; }
        }
      `}</style>

      <Navbar />

      {/* HERO */}
      <div className="contact-hero" style={{ background: "#F5F0E8", borderBottom: "0.5px solid #D5C9B0" }}>
         <div style={{ fontSize: "11px", color: "#888780", marginBottom: "14px" }}>
                  <Link href="/" style={{ color: "#888780", textDecoration: "none" }}>Home</Link>
                  <span style={{ color: "#2D6A4F" }}> / Contact</span>
                </div>
        <div style={{ fontSize: "10px", letterSpacing: "1.5px", color: "#2D6A4F", fontWeight: 500, marginBottom: "12px", marginTop: "10px" }}>
          GET IN TOUCH
        </div>
        <h1 style={{ fontFamily: "var(--font-serif)", fontWeight: 500, lineHeight: 1.15, color: "#1C1C1C", marginBottom: "12px" }}>
          Talk to someone who{" "}
          <em style={{ color: "#2D6A4F", fontStyle: "italic" }}>knows the platforms.</em>
        </h1>
        <p style={{ fontSize: "14px", color: "#555550", lineHeight: 1.75, maxWidth: "560px" }}>
          Whether you have a specific project, a question about our services, or just want to understand what&apos;s possible — we respond within 4 hours on business days.
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="contact-main">

        {/* FORM */}
        <div className="contact-form">
          <div style={{ fontSize: "10px", letterSpacing: "1.2px", color: "#2D6A4F", fontWeight: 500, marginBottom: "14px" }}>
            SEND US A MESSAGE
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "20px", fontWeight: 500, color: "#1C1C1C", marginBottom: "6px" }}>
            What can we help you with?
          </h2>
          <p style={{ fontSize: "12px", color: "#888780", lineHeight: 1.6, marginBottom: "28px" }}>
            Fill in the form and we&apos;ll get back to you within 4 hours on business days.
          </p>

          <div style={{ marginBottom: "14px" }}>
            <label style={labelStyle}>Name <span style={{ color: "#2D6A4F" }}>*</span></label>
            <input style={inputStyle} name="name" type="text" placeholder="Your name"
              value={form.name} onChange={handleChange} required />
          </div>

          <div style={{ marginBottom: "14px" }}>
            <label style={labelStyle}>Email <span style={{ color: "#2D6A4F" }}>*</span></label>
            <input style={inputStyle} name="email" type="email" placeholder="you@yourstore.com"
              value={form.email} onChange={handleChange} required />
          </div>

          <div style={{ marginBottom: "14px" }}>
            <label style={labelStyle}>What are you inquiring about? <span style={{ color: "#2D6A4F" }}>*</span></label>
            <select style={{ ...inputStyle, appearance: "none" as const }} name="topic"
              value={form.topic} onChange={handleChange} required>
              <option value="">Select a topic</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <label style={labelStyle}>Your message <span style={{ color: "#888780", fontWeight: 400 }}>(optional)</span></label>
            <textarea style={{ ...inputStyle, height: "120px", resize: "none" as const }}
              name="message" placeholder="Tell us about your project, current challenges, or what you'd like help with..."
              value={form.message} onChange={handleChange} />
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={labelStyle}>How did you hear about us? <span style={{ color: "#888780", fontWeight: 400 }}>(optional)</span></label>
            <select style={{ ...inputStyle, appearance: "none" as const }} name="hearAbout"
              value={form.hearAbout} onChange={handleChange}>
              <option value="">Select one</option>
              <option>Google search</option>
              <option>LinkedIn</option>
              <option>Referral from a colleague</option>
              <option>Industry forum or group</option>
              <option>Other</option>
            </select>
            {form.hearAbout === "Other" && (
              <input
                style={{ ...inputStyle, marginTop: "8px" }}
                name="hearAboutOther"
                type="text"
                placeholder="Please tell us how you found us"
                value={form.hearAboutOther}
                onChange={handleChange}
                autoFocus
              />
            )}
          </div>

          {/* SUBMIT */}
          <div style={{ borderTop: "0.5px solid #EDE5D5", paddingTop: "24px" }}>
            {error && (
              <div style={{ background: "#FEF2F2", border: "0.5px solid #FECACA", borderRadius: "4px", padding: "10px 14px", fontSize: "12px", color: "#DC2626", marginBottom: "16px" }}>
                {error}
              </div>
            )}
            <div
              className="contact-submit-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
            {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
              <>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                  onChange={(token) => setCaptchaVerified(!!token)}
                  onExpired={() => setCaptchaVerified(false)}
                />
              </>
            )}
            <button
              onClick={handleSubmit}
              disabled={loading || (!!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && !captchaVerified)}
              style={{ flex: 1, background: loading || (!!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && !captchaVerified) ? "#88B8A0" : "#2D6A4F", color: "#fff", border: "none", padding: "30px 24px", borderRadius: "4px", fontSize: "14px", fontWeight: 500, cursor: loading || (!!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && !captchaVerified) ? "not-allowed" : "pointer", transition: "background 0.15s" }}
            >
              {loading ? "Sending..." : "Send message →"}
            </button>
            </div>
            <div style={{ textAlign: "center", fontSize: "11px", color: "#888780", marginTop: "10px" }}>
              We respond within 4 hours on business days · Your data is never shared
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="contact-sidebar">
          <div style={{ background: "#FFFFFF", border: "0.5px solid #D5C9B0", borderRadius: "8px", padding: "20px", marginBottom: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 500, color: "#1C1C1C", marginBottom: "16px", letterSpacing: "0.3px" }}>
              CONTACT DETAILS
            </div>

            {/* WhatsApp — top of contact details */}
            <a
              href="https://wa.me/919811018501?text=Hi%2C%20I%20have%20a%20question%20about%20Professional%20IT%20Services"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => window.gtag?.("event", "contact_whatsapp_click")}
              style={{ display: "flex", alignItems: "center", gap: "12px", background: "#25D366", borderRadius: "6px", padding: "10px 14px", textDecoration: "none", marginBottom: "16px" }}
            >
              <div style={{ width: "32px", height: "32px", borderRadius: "6px", background: "rgba(255,255,255,0.2)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 24 24" style={{ width: "16px", height: "16px" }} fill="#ffffff">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 600, color: "#ffffff" }}>Chat on WhatsApp</div>
                <div style={{ fontSize: "11px", color: "#d4f5e0" }}>Quick questions? We reply fast.</div>
              </div>
            </a>

            {/* Contact info entries */}
            {contactInfo.map((c, i) => (
              <div key={c.label} style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: i < contactInfo.length - 1 ? "14px" : 0 }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "6px", background: "#E8F5EE", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {c.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: "13px", fontWeight: 600, color: "#1C1C1C", margin: "0 0 4px 0" }}>{c.label}</h3>
                  {c.label === "Office Address" ? (
                    <div style={{ fontSize: "13px", lineHeight: 1.65 }}>
                      <span style={{ fontWeight: 600, color: "#1C1C1C" }}>Professional ITS</span>
                      <br />
                      <span style={{ fontWeight: 400, color: "#888780" }}>87, Kailash Vihar, City Center<br />Gwalior M.P. INDIA 474002</span>
                    </div>
                  ) : (
                    <div style={{ fontSize: "13px", fontWeight: 500, color: "#1C1C1C", lineHeight: 1.55 }}>{c.value}</div>
                  )}
                  {"sub" in c && <div style={{ fontSize: "11px", color: "#888780", marginTop: "1px" }}>{c.sub}</div>}
                </div>
              </div>
            ))}

            {/* Map */}
            <div style={{ borderRadius: "8px", overflow: "hidden", border: "0.5px solid #D5C9B0", marginTop: "16px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.6613487636378!2d78.19056254107994!3d26.207692453695984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c432313ac96b%3A0x2333ef1bc802b789!2sProfessional%20ITS!5e0!3m2!1sen!2sin!4v1776878216706!5m2!1sen!2sin"
                title="Professional ITS office location — 87 Kailash Vihar, City Center, Gwalior, M.P., India"
                aria-label="Google Map showing Professional ITS office location in Gwalior, India"
                width="100%"
                height="140"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Audit CTA */}
          <div style={{ background: "#E8F5EE", border: "0.5px solid #9FE1CB", borderRadius: "6px", padding: "16px" }}>
            <div style={{ fontSize: "12px", fontWeight: 500, color: "#085041", marginBottom: "6px" }}>
              Prefer to start with an audit?
            </div>
            <div style={{ fontSize: "11px", color: "#0F6E56", lineHeight: 1.6, marginBottom: "12px" }}>
              A free 50-SKU catalog audit is the fastest way to get a concrete picture of what we&apos;d fix and how we&apos;d work together.
            </div>
            <Link href="/audit" style={{ display: "block", background: "#2D6A4F", color: "#fff", padding: "10px 16px", borderRadius: "4px", fontSize: "12px", fontWeight: 500, textAlign: "center", textDecoration: "none" }}>
              Get free catalog audit
            </Link>
          </div>
        </div>
      </div>

      {/* Trust Stats */}
      <section style={{ padding: "32px", background: "#FDFAF5", borderTop: "0.5px solid #D5C9B0" }}>
        <div className="roi-grid">
          {[
            {
              number: "1,500+",
              title: "Stores served globally",
              body: "Across 15+ platforms and marketplaces — small catalogs to 500,000-SKU enterprises.",
            },
            {
              number: "98%",
              title: "Client retention",
              body: "Year-on-year. The work renews because the operations team earns it.",
            },
            {
              number: "4 hr",
              title: "Response SLA",
              body: "Across every account, every size — measured and reported weekly.",
            },
            {
              number: "17 yrs",
              title: "In e-commerce ops",
              body: "Exclusively. We've never pivoted, never become a generalist agency.",
            },
          ].map((stat) => (
            <div
              key={stat.title}
              style={{
                background: "#F5F0E8",
                border: "0.5px solid #D5C9B0",
                borderRadius: "6px",
                padding: "16px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "28px",
                  color: "#2D6A4F",
                  fontWeight: 500,
                }}
              >
                {stat.number}
              </div>
              <strong style={{ display: "block", fontSize: "13px", marginBottom: "4px", marginTop: "4px" }}>
                {stat.title}
              </strong>
              <p style={{ fontSize: "12px", color: "#555550", lineHeight: 1.6, margin: 0 }}>
                {stat.body}
              </p>
            </div>
          ))}
        </div>
      </section>


      <Footer />
    </div>
  );
}
