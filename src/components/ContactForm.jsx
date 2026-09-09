import { useState } from "react";
import { SITE } from "../data/content";
import { submitMessage } from "../lib/api";
import { IconCheck, IconMail, IconAlert } from "./Icons";

const serviceOptions = [
  "",
  "Website Development",
  "Digital Marketing Pack",
  "School / Institution Kit",
  "Business Documentation",
  "Not sure yet — help me decide",
];

const empty = { name: "", email: "", phone: "", service: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(null); // { kind: "ok" | "err", text }
  const [sending, setSending] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSending(true);
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      service: form.service,
      message: form.message.trim(),
    };

    const res = await submitMessage(payload);

    if (res.status === "ok") {
      setStatus({
        kind: "ok",
        text: "Thanks — your message is in. We'll reply by email, usually the same day.",
      });
      setForm(empty);
    } else if (res.status === "unconfigured") {
      openMailto(payload);
      setStatus({
        kind: "ok",
        text: "Opening your email app with the message pre-filled — press send and we'll get back to you fast.",
      });
    } else {
      openMailto(payload);
      setStatus({
        kind: "err",
        text: "Couldn't save the message online, so we've opened your email app instead — please just hit send.",
      });
    }
    setSending(false);
  }

  function openMailto(p) {
    const subject = p.service
      ? `New project enquiry — ${p.service}`
      : "New project enquiry";
    const body = [
      "Hi VASK HUB, I'd like to know more.",
      "",
      `Name: ${p.name}`,
      `Email: ${p.email}`,
      p.phone && `Phone: ${p.phone}`,
      p.service && `Service: ${p.service}`,
      p.message && `Details: ${p.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" id="contactForm" onSubmit={onSubmit} noValidate>
      {status && (
        <div className={`form-status form-status--${status.kind}`}>
          {status.kind === "ok" ? (
            <IconCheck size={20} />
          ) : (
            <IconAlert size={20} />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <div className="field-row">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" type="text" placeholder="e.g. Meera Nair" required value={form.name} onChange={update} />
        </div>
        <div className="field">
          <label htmlFor="c-business-email">Your email</label>
          <input id="c-business-email" name="email" type="email" placeholder="you@example.com" required value={form.email} onChange={update} />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="c-phone">Phone (optional)</label>
          <input id="c-phone" name="phone" type="tel" placeholder="e.g. 98765 43210" value={form.phone} onChange={update} />
        </div>
        <div className="field">
          <label htmlFor="c-service">What do you need?</label>
          <select id="c-service" name="service" value={form.service} onChange={update}>
            {serviceOptions.map((s) => (
              <option key={s || "none"} value={s} disabled={!s}>
                {s || "Choose a service"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-message">Tell us a little about your project</label>
        <textarea
          id="c-message"
          name="message"
          placeholder="e.g. We run a small clinic and need a website with appointment bookings, plus an Instagram page."
          value={form.message}
          onChange={update}
        />
      </div>

      <button className="btn btn--primary btn--large" type="submit" disabled={sending}>
        <IconMail className="icon" />
        {sending ? "Sending…" : "Send us your details"}
      </button>
      <p className="form-note">
        Saved securely to our database, or pre-filled into an email to {SITE.email} if the
        form service isn't configured yet.
      </p>
    </form>
  );
}