"use client";
import { useActionState, useEffect, useRef } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions/contact";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  if (state.ok) {
    return (
      <div className="card flex flex-col items-center justify-center gap-3 p-10 text-center">
        <CheckCircle2 className="text-live" size={28} />
        <p className="text-lg font-medium">Message sent — thank you!</p>
        <p className="text-sm text-muted">I'll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} className="card space-y-4 p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Name</span>
          <input name="name" required maxLength={100} autoComplete="name" className="input" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Email</span>
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="input" placeholder="you@company.com" />
        </label>
      </div>
      {/* honeypot — hidden from humans */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block">
        <span className="mb-1.5 block text-xs text-muted">Message</span>
        <textarea
          name="body"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          className="input resize-none"
          placeholder="Tell me about your project or role…"
          data-lenis-prevent
        />
      </label>
      {state.error && <p className="text-sm text-red-400">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto">
        {pending ? "Sending…" : "Send message"} <Send size={14} />
      </button>
    </form>
  );
}
