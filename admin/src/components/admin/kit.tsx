"use client";

import { useEffect, type ReactNode } from "react";
import { cx } from "@/lib/utils";

export function PageTitle({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-[1.6rem] font-semibold leading-tight">{title}</h1>
        {sub && <p className="text-muted mt-1 max-w-2xl">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = "", pad = true }: { children: ReactNode; className?: string; pad?: boolean }) {
  return <div className={cx("bg-white border border-line rounded-lg", pad && "p-5", className)}>{children}</div>;
}

export function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "warn" | "good" }) {
  return (
    <Card>
      <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
      <p className={cx("text-[1.75rem] font-semibold mt-1 leading-none", tone === "warn" && "text-laterite", tone === "good" && "text-forest")}>{value}</p>
      {hint && <p className="text-xs text-muted mt-2">{hint}</p>}
    </Card>
  );
}

const TONES: Record<string, string> = {
  green: "bg-emerald-50 text-emerald-800 border-emerald-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  red: "bg-red-50 text-red-700 border-red-200",
  blue: "bg-sky-50 text-sky-800 border-sky-200",
  gray: "bg-stone-100 text-stone-600 border-stone-200",
};
export function Badge({ children, tone = "gray" }: { children: ReactNode; tone?: keyof typeof TONES }) {
  return <span className={cx("inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", TONES[tone])}>{children}</span>;
}

export const statusTone = (s: string) =>
  ({ Confirmed: "blue", Completed: "green", Cancelled: "gray", Pending: "amber", "Deposit paid": "blue", "Paid in full": "green", Refunded: "red", New: "amber", Replied: "blue", Closed: "gray" } as Record<string, string>)[s] ?? "gray";

type BtnProps = { children: ReactNode; onClick?: () => void; variant?: "primary" | "secondary" | "danger" | "ghost"; type?: "button" | "submit"; disabled?: boolean; className?: string; small?: boolean };
export function Button({ children, onClick, variant = "primary", type = "button", disabled, className, small }: BtnProps) {
  const v = {
    primary: "bg-laterite text-white hover:bg-laterite-dark",
    secondary: "bg-white border border-[#d9d3c8] text-ink hover:bg-stone-50",
    danger: "bg-white border border-red-300 text-red-700 hover:bg-red-50",
    ghost: "text-muted hover:text-ink hover:bg-stone-100",
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={cx("inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed", small ? "px-3 py-1.5 text-sm" : "px-4 py-2", v, className)}>
      {children}
    </button>
  );
}

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cx("block", className)}>
      <span className="block text-sm font-semibold mb-1">{label}</span>
      {children}
      {hint && <span className="block text-xs text-muted mt-1">{hint}</span>}
    </label>
  );
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/45" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={title}>
      <div className={cx("bg-white rounded-lg w-full max-h-[90vh] overflow-y-auto shadow-xl", wide ? "max-w-3xl" : "max-w-lg")}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-line sticky top-0 bg-white">
          <h2 className="font-semibold text-lg">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="text-muted hover:text-ink text-2xl leading-none cursor-pointer px-1">×</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function Empty({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="text-center py-14 px-4">
      <p className="font-semibold">{title}</p>
      {text && <p className="text-muted mt-1 max-w-md mx-auto">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Table({ head, children, min = 760 }: { head: string[]; children: ReactNode; min?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-muted border-b border-line">
            {head.map((h) => <th key={h} className="py-2.5 px-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody className="[&_td]:py-3 [&_td]:px-3 [&_tr]:border-b [&_tr]:border-line/70 [&_tr:last-child]:border-0">{children}</tbody>
      </table>
    </div>
  );
}

export function Tabs<T extends string>({ items, value, onChange }: { items: { id: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="tablist">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)}
          className={cx("rounded-md px-3 py-1.5 text-sm font-semibold cursor-pointer", value === t.id ? "bg-soil text-cream" : "text-muted hover:bg-stone-100")}>
          {t.label}{t.count !== undefined && <span className="ml-1.5 opacity-70">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
