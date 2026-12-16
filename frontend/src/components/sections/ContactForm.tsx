"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Btn } from "@/components/ui/ui";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      await api("/inquiries", { method: "POST", body: JSON.stringify(f) });
      setState("done");
      setF({ name: "", phone: "", message: "" });
    } catch (x) {
      setErr((x as Error).message || "Could not send. Please try WhatsApp.");
      setState("error");
    }
  };

  if (state === "done")
    return (
      <div className="rounded-md border border-forest/30 bg-forest/5 p-6" role="status">
        <p className="font-semibold text-lg">धन्यवाद! Your message is with us.</p>
        <p className="text-soil/75 mt-1">We will call or WhatsApp you soon, usually within a few hours.</p>
        <button onClick={() => setState("idle")} className="mt-4 text-sm underline cursor-pointer">Send another message</button>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block"><span className="block text-sm font-semibold mb-1">Your name</span>
        <input required maxLength={80} className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
      <label className="block"><span className="block text-sm font-semibold mb-1">Phone number</span>
        <input required minLength={7} maxLength={20} inputMode="tel" className="field" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" /></label>
      <label className="block"><span className="block text-sm font-semibold mb-1">How can we help?</span>
        <textarea required maxLength={1000} rows={5} className="field" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Dates, number of guests, questions…" /></label>
      {state === "error" && <p role="alert" className="text-laterite text-sm">{err}</p>}
      <Btn type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</Btn>
    </form>
  );
}
