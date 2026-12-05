"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "../actions";

const INITIAL: SubscribeState = { status: "idle", message: "" };

export default function WaitlistForm() {
  const [state, action, pending] = useActionState(subscribe, INITIAL);

  return (
    <>
      <form className="mt-6 flex flex-col gap-3 sm:flex-row" action={action}>
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          disabled={state.status === "success"}
          className="h-11 flex-1 border border-rule bg-paper px-5 font-ui text-sm text-ink placeholder:text-ink-secondary focus:border-rule-heavy focus:outline-none disabled:text-ink-tertiary"
        />
        {/* Honeypot: hidden from people, tempting to bots */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={pending || state.status === "success"}
          className="btn-primary cursor-pointer disabled:cursor-default disabled:border-rule disabled:text-ink-tertiary disabled:hover:bg-transparent disabled:hover:text-ink-tertiary"
        >
          {pending ? "Sending…" : state.status === "success" ? "Joined" : "Join the waitlist"}
        </button>
      </form>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 font-ui text-xs ${state.status === "error" ? "text-accent" : "text-ink-tertiary"}`}
      >
        {state.message || "One email when the pilot opens. No spam."}
      </p>
    </>
  );
}
