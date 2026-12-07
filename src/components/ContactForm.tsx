"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { enquiryTypes } from "@/lib/enquiry";

export default function ContactForm() {
  const [type, setType] = useState("general");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const started = useRef(0);

  useEffect(() => {
    started.current = Date.now();
    const wanted = new URLSearchParams(window.location.search).get("type");
    if (enquiryTypes.some((t) => t.value === wanted)) setType(wanted!);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = { ...Object.fromEntries(new FormData(e.currentTarget)), elapsed: Date.now() - started.current };
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState("done");
    } catch (err) {
      setState("error");
      setError(err instanceof Error && err.message ? err.message : "Your message could not be sent. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-t-4 border-coral bg-charcoal p-10 text-paper"
      >
        <h2 className="display h-md">Message sent</h2>
        <p className="lead mt-5">
          Thank you for getting in touch. Your message has been received. If your enquiry requires a response, the team
          will be in touch using the email address you provided.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <label className="field">
        Full name
        <input className="input" name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label className="field">
        Email address
        <input className="input" name="email" type="email" required maxLength={254} autoComplete="email" />
      </label>
      <label className="field">
        Organisation (optional)
        <input className="input" name="organisation" maxLength={150} autoComplete="organization" />
      </label>
      <label className="field">
        Enquiry type
        <select className="input" name="type" value={type} onChange={(e) => setType(e.target.value)}>
          {enquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field sm:col-span-2">
        Subject
        <input className="input" name="subject" maxLength={150} />
      </label>
      <label className="field sm:col-span-2">
        Message
        <textarea className="input min-h-44 resize-y" name="message" required maxLength={5000} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <label className="flex items-start gap-3 sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1.5 size-4 accent-coral-deep" />
        <span>
          I agree to my details being used to respond to this enquiry, as described in the{" "}
          <Link href="/privacy" className="link">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-dark w-full sm:w-auto" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="alert" className="mt-4 font-bold text-coral-deep">
          {state === "error" && error}
        </p>
      </div>
    </form>
  );
}
