"use client";

import { useState } from "react";
import { buildEnquiryMailto, validateEnquiry } from "@/lib/enquiry";

const initialForm = {
  offering: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  date: "",
  people: "",
  referral: "",
  requirements: "",
  spam: "",
};

export default function ContactSection({ site, services, packages, initialOffering = "" }) {
  const [form, setForm] = useState({ ...initialForm, offering: initialOffering });
  const [errors, setErrors] = useState({});
  const [preparedUrl, setPreparedUrl] = useState("");
  const [showForm, setShowForm] = useState(Boolean(initialOffering));

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setPreparedUrl("");
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateEnquiry(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(`enquiry-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }
    const url = buildEnquiryMailto(form, site.email);
    setPreparedUrl(url);
    window.location.assign(url);
  }

  const field = (name, label, type = "text", required = true) => (
    <div className={`form-field ${errors[name] ? "has-error" : ""}`}>
      <label htmlFor={`enquiry-${name}`}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input
        id={`enquiry-${name}`}
        name={name}
        type={type}
        value={form[name]}
        onChange={(event) => update(name, event.target.value)}
        required={required}
        aria-required={required}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `error-${name}` : undefined}
      />
      {errors[name] && <span className="field-error" id={`error-${name}`} role="alert">{errors[name]}</span>}
    </div>
  );

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-grid">
        <div className="contact-details" data-reveal>
          <h2>Ready to start your trip to Bali?</h2>
          <p>Give us a call or send us an email and we will get back to you as soon as possible.</p>
          <address>
            <span>{site.address}</span>
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href="https://wa.me/6282144301756" target="_blank" rel="noopener noreferrer">WhatsApp the main site contact</a>
          </address>
          <div className="contact-map">
            <iframe src={site.map} title="Bali Spiritual Journey by Mirah Delima Institute map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <div className="enquiry-panel" data-reveal>
          <div className="enquiry-heading">
            <h2>Plan your enquiry</h2>
            <p>Prepare an email to {site.email}. Your enquiry is only sent when you send the draft in your email app.</p>
            <button type="button" className="button button-primary enquiry-toggle" onClick={() => setShowForm(!showForm)} aria-expanded={showForm} aria-controls="enquiry-form">
              {showForm ? "Close enquiry form" : "Start an enquiry"}
            </button>
          </div>
          {!showForm && (
            <div className="enquiry-visual">
              <img src={site.introImages[1].src} srcSet={site.introImages[1].srcSet} sizes="(max-width: 900px) 100vw, 40vw" alt={site.introImages[1].alt} width={site.introImages[1].width} height={site.introImages[1].height} loading="lazy" />
            </div>
          )}
          {showForm && (
          <form id="enquiry-form" onSubmit={submit} noValidate>
            <div className={`form-field form-field-full ${errors.offering ? "has-error" : ""}`}>
              <label htmlFor="enquiry-offering">Experience or package *</label>
              <select id="enquiry-offering" value={form.offering} onChange={(event) => update("offering", event.target.value)} required aria-invalid={Boolean(errors.offering)} aria-describedby={errors.offering ? "error-offering" : undefined}>
                <option value="">Please choose</option>
                <optgroup label="Experiences">
                  {services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
                </optgroup>
                <optgroup label="Tour packages">
                  {packages.map((item) => <option key={item.id} value={item.title}>{item.title}</option>)}
                </optgroup>
              </select>
              {errors.offering && <span className="field-error" id="error-offering" role="alert">{errors.offering}</span>}
            </div>
            <div className="form-grid">
              {field("firstName", "First name")}
              {field("lastName", "Last name")}
              {field("email", "Email", "email")}
              {field("phone", "Phone", "tel")}
              {field("date", "Preferred date", "date")}
              {field("people", "Total people", "number")}
            </div>
            <div className={`form-field ${errors.referral ? "has-error" : ""}`}>
              <label htmlFor="enquiry-referral">How did you find us? *</label>
              <select id="enquiry-referral" value={form.referral} onChange={(event) => update("referral", event.target.value)} required aria-invalid={Boolean(errors.referral)}>
                <option value="">Please choose</option>
                {["Friend/Word of mouth", "Google Search", "Yahoo Search", "Bing Search", "Facebook/Instagram", "Online Travel Agent"].map((option) => <option key={option}>{option}</option>)}
              </select>
              {errors.referral && <span className="field-error" role="alert">{errors.referral}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="enquiry-requirements">Special requirements</label>
              <textarea id="enquiry-requirements" value={form.requirements} onChange={(event) => update("requirements", event.target.value)} rows="3" />
            </div>
            {field("spam", "Anti-spam: what is five plus 6?", "text")}
            <div className="form-submit">
              <button type="submit" className="button button-primary">Prepare email enquiry</button>
              <p>No reservation or sent message is implied by this action.</p>
            </div>
            {preparedUrl && (
              <p className="prepared-enquiry" role="status">Your email app has been asked to open a draft. If it did not open, <a href={preparedUrl}>open the email draft</a>.</p>
            )}
          </form>
          )}
        </div>
      </div>
    </section>
  );
}
