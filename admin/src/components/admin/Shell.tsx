"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useAdmin } from "@/lib/store";
import { SITE_URL } from "@/lib/api";
import { Button } from "@/components/admin/kit";
import { cx } from "@/lib/utils";

const ICON: Record<string, string> = {
  dashboard: "M4 13h6V4H4v9zm0 7h6v-5H4v5zm10 0h6V11h-6v9zm0-16v5h6V4h-6z",
  bookings: "M7 3v2M17 3v2M4 8h16M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z",
  calendar: "M4 6h16M4 12h16M4 18h16M8 3v18M16 3v18",
  payments: "M3 7h18v10H3V7zm0 3h18M7 15h3",
  guests: "M16 11a4 4 0 10-8 0 4 4 0 008 0zM4 20a8 8 0 0116 0",
  packages: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5",
  hosts: "M3 11l9-7 9 7v9H3v-9zm7 9v-6h4v6",
  images: "M3 5h18v14H3V5zm3 11l4-5 3 3 2-2 4 4M8 9h.01",
  gallery: "M4 5h16v14H4V5zm0 11l5-5 4 4 3-3 4 4M9 9.5h.01",
  messages: "M4 5h16v11H8l-4 4V5z",
  reviews: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6zm7.4-3a7.4 7.4 0 00-.1-1.2l2-1.5-2-3.4-2.4 1a7.5 7.5 0 00-2-1.2L14.5 3h-4l-.4 2.7a7.5 7.5 0 00-2 1.2l-2.4-1-2 3.4 2 1.5a7.4 7.4 0 000 2.4l-2 1.5 2 3.4 2.4-1a7.5 7.5 0 002 1.2l.4 2.7h4l.4-2.7a7.5 7.5 0 002-1.2l2.4 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z",
  activity: "M3 12h4l3-8 4 16 3-8h4",
};

const GROUPS: { title: string; items: { href: string; label: string; icon: string; badge?: "msg" | "pay" | "rev" }[] }[] = [
  { title: "Overview", items: [{ href: "/", label: "Dashboard", icon: "dashboard" }] },
  {
    title: "Operations",
    items: [
      { href: "/bookings", label: "Bookings", icon: "bookings" },
      { href: "/calendar", label: "Calendar", icon: "calendar" },
      { href: "/payments", label: "Payments", icon: "payments", badge: "pay" },
      { href: "/guests", label: "Guests", icon: "guests" },
    ],
  },
  {
    title: "Business",
    items: [
      { href: "/packages", label: "Packages & Prices", icon: "packages" },
      { href: "/hosts", label: "Hosts", icon: "hosts" },
    ],
  },
  {
    title: "Website",
    items: [
      { href: "/gallery", label: "Gallery", icon: "gallery" },
      { href: "/images", label: "Site images", icon: "images" },
      { href: "/messages", label: "Messages", icon: "messages", badge: "msg" },
      { href: "/reviews", label: "Reviews", icon: "reviews", badge: "rev" },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/settings", label: "Settings", icon: "settings" },
      { href: "/activity", label: "Activity log", icon: "activity" },
    ],
  },
];

function Icon({ name }: { name: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICON[name]} />
    </svg>
  );
}

function Logo() {
  return (
    <span className="font-serif text-2xl font-semibold leading-none text-cream">
      Kokan<span className="italic text-[#e88a6a]">Ghar</span>
      <span className="ml-2 align-middle text-[0.62rem] font-sans font-semibold uppercase tracking-[0.18em] text-gold">Admin</span>
    </span>
  );
}

function Login() {
  const { login } = useAdmin();
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [bad, setBad] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <div className="min-h-screen grid place-items-center bg-soil-deep px-5">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const ok = await login(pw);
          setBusy(false);
          if (!ok) setBad(true);
        }}
        className="w-full max-w-sm bg-white rounded-lg p-8 shadow-xl"
      >
        <div className="bg-soil-deep rounded-md px-4 py-3 inline-block"><Logo /></div>
        <h1 className="mt-6 text-xl font-semibold">Sign in</h1>
        <p className="text-muted text-sm mt-1">Enter the admin password to manage KokanGhar.</p>
        <label className="block mt-5">
          <span className="block text-sm font-semibold mb-1">Password</span>
          <div className="relative">
            <input type={showPw ? "text" : "password"} autoFocus autoComplete="current-password" className="field pr-12" value={pw} onChange={(e) => { setPw(e.target.value); setBad(false); }} />
            <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 grid place-items-center rounded-md text-muted hover:text-ink cursor-pointer">
              {showPw ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A10.7 10.7 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              )}
            </button>
          </div>
        </label>
        {bad && <p role="alert" className="text-red-700 text-sm mt-2">Incorrect password. Please try again.</p>}
        <Button type="submit" className="w-full mt-5" disabled={busy || !pw}>{busy ? "Signing in…" : "Sign in"}</Button>
        <a href={SITE_URL} className="block text-sm text-muted hover:text-ink mt-5">Back to website</a>
      </form>
    </div>
  );
}

export default function Shell({ children }: { children: ReactNode }) {
  const { ready, authed, data, logout, toasts, loading, reload } = useAdmin();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  if (!ready) return <div className="min-h-screen bg-soil-deep" />;
  if (!authed) return <Login />;

  const badges = {
    msg: data.messages.filter((m) => m.status === "New").length,
    pay: data.bookings.filter((b) => b.status !== "Cancelled" && b.total - b.paid > 0 && b.paymentStatus !== "Refunded").length,
    rev: data.reviews.filter((r) => !r.approved).length,
  };
  const active = (h: string) => (h === "/" ? pathname === "/" : pathname.startsWith(h));

  const nav = (
    <nav className="px-3 py-4 space-y-5" aria-label="Admin">
      {GROUPS.map((g) => (
        <div key={g.title}>
          <p className="px-3 mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cream/40">{g.title}</p>
          {g.items.map((i) => {
            const n = i.badge ? badges[i.badge] : 0;
            return (
              <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined}
                className={cx("flex items-center gap-3 rounded-md px-3 py-2 text-[0.93rem] transition-colors",
                  active(i.href) ? "bg-white/12 text-white font-semibold" : "text-cream/75 hover:bg-white/8 hover:text-white")}>
                <Icon name={i.icon} />
                <span className="flex-1">{i.label}</span>
                {n > 0 && <span className="rounded-full bg-laterite text-white text-[0.7rem] font-semibold px-1.5 min-w-5 text-center">{n}</span>}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="hidden lg:flex flex-col bg-soil-deep sticky top-0 h-screen overflow-y-auto">
        <div className="px-5 pt-6 pb-2"><Logo /></div>
        {nav}
        <div className="mt-auto p-4 border-t border-white/10 text-sm">
          <a href={SITE_URL} target="_blank" rel="noreferrer" className="block text-cream/70 hover:text-white py-1">View website ↗</a>
          <button onClick={logout} className="block text-cream/70 hover:text-white py-1 cursor-pointer">Sign out</button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-soil-deep px-4 h-14">
          <Logo />
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="text-cream p-2 cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </header>
        {open && (
          <div className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-30 bg-soil-deep overflow-y-auto">
            {nav}
            <div className="p-4 border-t border-white/10 flex gap-5 text-sm text-cream/80">
              <a href={SITE_URL} target="_blank" rel="noreferrer">View website ↗</a>
              <button onClick={logout} className="cursor-pointer">Sign out</button>
            </div>
          </div>
        )}
        <div className="hidden lg:flex items-center justify-end gap-3 px-8 h-14 border-b border-line bg-white">
          <span className="text-xs text-muted">{loading ? "Refreshing…" : "Data is saved to MongoDB"}</span>
          <Button variant="secondary" small onClick={reload}>Refresh</Button>
        </div>
        <main className="px-4 sm:px-6 lg:px-8 py-7 max-w-[1280px]">{children}</main>
      </div>

      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={cx("toast-in rounded-md px-4 py-2.5 text-sm font-semibold shadow-lg", t.kind === "ok" ? "bg-forest text-white" : "bg-red-700 text-white")}>{t.text}</div>
        ))}
      </div>
    </div>
  );
}
