"use client";

import { FormEvent } from "react";
import { ArrowIcon } from "./Icons";

type Props = {
  whatsapp: string;
  labels: { name: string; phone: string; email: string; message: string; send: string };
};

// No backend yet: the request opens WhatsApp with the message pre-filled.
export default function ContactForm({ whatsapp, labels }: Props) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      `${labels.name}: ${f.get("name") ?? ""}`,
      `${labels.phone}: ${f.get("phone") ?? ""}`,
      `${labels.email}: ${f.get("email") ?? ""}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">
        <span>{labels.name}</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        <span>{labels.phone}</span>
        <input name="phone" type="tel" required autoComplete="tel" dir="ltr" />
      </label>
      <label className="field">
        <span>{labels.email}</span>
        <input name="email" type="email" autoComplete="email" dir="ltr" />
      </label>
      <label className="field">
        <span>{labels.message}</span>
        <textarea name="message" rows={3} />
      </label>
      <button type="submit" className="btn btn--red">
        <span>{labels.send}</span>
        <span className="btn__dot"><ArrowIcon /></span>
      </button>
    </form>
  );
}
