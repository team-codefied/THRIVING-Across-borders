"use client";

import { useState } from "react";
import { Check, Copy, Printer } from "lucide-react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setStatus("done");
        } catch {
          setStatus("failed");
        }
        setTimeout(() => setStatus("idle"), 2500);
      }}
    >
      {status === "done" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{status === "done" ? "Copied" : status === "failed" ? "Select the text to copy" : label}</span>
    </button>
  );
}

export function PrintButton() {
  return (
    <button type="button" className="btn" onClick={() => window.print()}>
      <Printer className="size-4" aria-hidden />
      Print or save as PDF
    </button>
  );
}
