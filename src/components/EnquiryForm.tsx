"use client";

import { FormEvent, useState } from "react";
import { whatsappUrl } from "@/data/elysian.data";

const interests = [
  "Land Purchase",
  "Cottage Purchase",
  "Greenhouse Lease",
  "Building Development",
  "General Enquiry",
];

export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const interest = String(form.get("interest") || "");
    const message = String(form.get("message") || "").trim();

    if (!name || !email || !phone || !interest || !message) return;

    const text =
      `Hello, my name is ${name}.\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Interest: ${interest}\n` +
      `Message: ${message}`;

    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="elysian-form" onSubmit={submit}>
      {sent && (
        <p className="elysian-form-success">
          Your enquiry is ready to send on WhatsApp.
        </p>
      )}

      <div className="elysian-form-row">
        <label>
          Full Name
          <input name="name" required />
        </label>

        <label>
          Email Address
          <input type="email" name="email" required />
        </label>
      </div>

      <div className="elysian-form-row">
        <label>
          Phone Number
          <input name="phone" required />
        </label>

        <label>
          Interest
          <select name="interest" required defaultValue="">
            <option value="" disabled>
              Select an option
            </option>
            {interests.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>

      <button className="elysian-button elysian-button-gold" type="submit">
        Continue to WhatsApp →
      </button>
    </form>
  );
}
