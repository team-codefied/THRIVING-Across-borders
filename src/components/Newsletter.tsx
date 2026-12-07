"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function Newsletter({ id = "newsletter" }: { id?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState("done");
      form.reset();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={submit} className="w-full max-w-xl">
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="input sm:flex-1"
        />
        <button type="submit" className="btn" disabled={state === "sending"}>
          {state === "sending" ? "Joining…" : "Join the list"}
        </button>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <label className="mt-3 flex items-start gap-3 text-sm opacity-80">
        <input type="checkbox" name="consent" required className="mt-1 size-4 accent-coral" />
        <span>
          Email me news about the book. See the{" "}
          <Link href="/privacy" className="link">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <p aria-live="polite" className="mt-3 min-h-6 font-bold">
        {state === "done" && "You're on the list. Thank you."}
        {state === "error" && message}
      </p>
    </form>
  );
}
