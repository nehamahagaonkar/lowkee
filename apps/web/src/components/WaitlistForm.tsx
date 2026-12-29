"use client";

import { FormEvent, useState } from "react";
import { z } from "zod";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const waitlistSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  brandName: z.string().trim().min(2, "Enter your brand name."),
});

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = new FormData(event.currentTarget);
    if (String(form.get("website") ?? "")) {
      setStatus("success");
      setMessage("Thanks. Your details have been received.");
      event.currentTarget.reset();
      return;
    }

    const parsed = waitlistSchema.safeParse({
      email: form.get("email"),
      brandName: form.get("brandName"),
    });

    if (!parsed.success) {
      setStatus("error");
      setMessage(parsed.error.errors[0]?.message ?? "Check your details.");
      return;
    }

    if (!isSupabaseConfigured) {
      setStatus("error");
      setMessage("Demo mode: waitlist submissions are unavailable.");
      return;
    }

    const { error } = await supabase.from("waitlist").insert({
      email: parsed.data.email,
      brand_name: parsed.data.brandName,
      source: "website",
    });

    if (error) {
      setStatus("error");
      setMessage(
        error.code === "23505"
          ? "This email is already on the waitlist."
          : "We could not add you. Please try again.",
      );
      return;
    }

    setStatus("success");
    setMessage("You're on the waitlist.");
    event.currentTarget.reset();
  }

  return (
    <form className={compact ? "waitlist-form compact" : "waitlist-form"} onSubmit={handleSubmit} noValidate>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="sr-only" htmlFor={compact ? "hero-email" : "cta-email"}>Work email</label>
      <input id={compact ? "hero-email" : "cta-email"} name="email" type="email" autoComplete="email" placeholder="work email" required />
      <label className="sr-only" htmlFor={compact ? "hero-brand" : "cta-brand"}>Brand name</label>
      <input id={compact ? "hero-brand" : "cta-brand"} name="brandName" type="text" autoComplete="organization" placeholder="brand name" required />
      <button type="submit" className="button brand-button" disabled={status === "loading"}>
        {status === "loading" ? "Joining…" : "Join the waitlist"}
      </button>
      <p className="form-status" role="status" aria-live="polite" data-state={status}>
        {message}
      </p>
    </form>
  );
}
