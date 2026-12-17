"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Btn } from "@/components/ui/ui";

const TOPICS = ["Booking and dates", "Group or family trip", "Food and stay", "Existing booking", "Something else"];
const MAX = 1000;

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", topic: TOPICS[0], message: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      await api("/inquiries", {
        method: "POST",
        body: JSON.stringify({ name: f.name, phone: f.phone, message: `[${f.topic}] ${f.message}`.slice(0, MAX) }),
      });
      setState("done");
      setF({ name: "", phone: "", topic: TOPICS[0], message: "" });
    } catch (x) {
      setErr((x as Error).message || "Could not send your message. Please try WhatsApp.");
      setState("error");
    }
  };

  if (state === "done")
    return (
      <div role="status" className="py-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest text-cream">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <h3 className="font-mr text-2xl mt-5">धन्यवाद, संदेश मिळाला.</h3>
        <p className="text-soil/70 mt-2 max-w-sm mx-auto">We will call or WhatsApp you, usually within a few hours.</p>
        <button onClick={() => setState("idle")} className="mt-6 text-sm font-semibold underline underline-offset-4 cursor-pointer">Send another message</button>
      </div>
    );

  const label = "block text-sm font-semibold mb-1.5";
  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block"><span className={label}>Your name</span>
          <input required maxLength={80} className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" placeholder="Full name" /></label>
        <label className="block"><span className={label}>Phone number</span>
          <input required minLength={7} maxLength={20} inputMode="tel" className="field" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" placeholder="10-digit mobile number" /></label>
      </div>
      <label className="block"><span className={label}>What is it about?</span>
        <select className="field" value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label className="block"><span className={label}>Message</span>
        <textarea required maxLength={MAX - 40} rows={5} className="field" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Dates, number of guests, anything you would like to know" />
        <span className="block text-xs text-soil/50 mt-1 text-right">{f.message.length} / {MAX - 40}</span></label>
      {state === "error" && <p role="alert" className="rounded-md bg-laterite/10 border border-laterite/30 text-laterite-dark px-4 py-3 text-sm">{err}</p>}
      <Btn type="submit" disabled={state === "sending"} className="w-full !py-3.5">{state === "sending" ? "Sending…" : "Send message"}</Btn>
      <p className="text-xs text-soil/55 text-center">We only use your number to reply to this message.</p>
    </form>
  );
}
