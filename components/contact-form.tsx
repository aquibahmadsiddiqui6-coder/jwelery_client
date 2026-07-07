"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-ink-200 bg-white/86 p-6 shadow-lift dark:border-white/10 dark:bg-white/[0.04]"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink-700 dark:text-ink-100">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="focus-ring h-12 rounded-md border border-ink-200 bg-white px-4 text-ink-950 dark:border-white/10 dark:bg-ink-950 dark:text-white"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink-700 dark:text-ink-100">
          Email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="focus-ring h-12 rounded-md border border-ink-200 bg-white px-4 text-ink-950 dark:border-white/10 dark:bg-ink-950 dark:text-white"
          />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-semibold text-ink-700 dark:text-ink-100">
        Interest
        <select
          name="interest"
          className="focus-ring h-12 rounded-md border border-ink-200 bg-white px-4 text-ink-950 dark:border-white/10 dark:bg-ink-950 dark:text-white"
        >
          <option>Private appointment</option>
          <option>Engagement guidance</option>
          <option>Care and repair</option>
          <option>Styling advice</option>
        </select>
      </label>
      <label className="mt-5 grid gap-2 text-sm font-semibold text-ink-700 dark:text-ink-100">
        Message
        <textarea
          required
          name="message"
          rows={6}
          className="focus-ring rounded-md border border-ink-200 bg-white px-4 py-3 text-ink-950 dark:border-white/10 dark:bg-ink-950 dark:text-white"
        />
      </label>
      <button type="submit" className="button-primary mt-6 w-full sm:w-fit">
        <Send className="h-4 w-4" />
        Send inquiry
      </button>
      {sent ? (
        <p className="mt-4 rounded-md bg-jewel-emerald/10 px-4 py-3 text-sm font-semibold text-jewel-emerald dark:bg-jewel-emerald/20 dark:text-emerald-200">
          Thank you. Your inquiry has been captured for this demo session.
        </p>
      ) : null}
    </form>
  );
}
