"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { api, clearToken, getToken, setToken } from "@/lib/api";
import type { Activity, Booking, GalleryItem, Host, Message, Pricing, Review, Settings } from "@/types";

type Toast = { id: number; text: string; kind: "ok" | "err" };

type Data = {
  bookings: Booking[];
  blocked: string[];
  prices: Record<string, number>;
  hosts: Host[];
  gallery: GalleryItem[];
  images: Record<string, string>;
  pricing: Pricing;
  reviews: Review[];
  messages: Message[];
  settings: Settings;
  activity: Activity[];
};

const EMPTY: Data = {
  bookings: [], blocked: [], prices: {}, hosts: [], gallery: [], images: {}, pricing: { packages: {}, groups: [] }, reviews: [], messages: [], activity: [],
  settings: { businessName: "KokanGhar", phone: "", whatsapp: "", email: "", address: "", maxGuestsPerDay: 14, depositPercent: 30, bookingsOpen: true },
};

// which endpoint stores which key
const PATH: Record<keyof Omit<Data, "activity">, string> = {
  bookings: "/admin/bookings", blocked: "/admin/blocked", prices: "/admin/prices", hosts: "/admin/hosts",
  gallery: "/admin/data/gallery", images: "/admin/data/images", pricing: "/admin/data/pricing", reviews: "/admin/data/reviews", messages: "/admin/data/messages", settings: "/admin/data/settings",
};

type Ctx = {
  ready: boolean;
  authed: boolean;
  loading: boolean;
  data: Data;
  login: (pw: string) => Promise<boolean>;
  logout: () => void;
  reload: () => Promise<void>;
  /** Replace one collection, optimistic with rollback on failure. `log` adds an activity entry. */
  save: <K extends keyof Omit<Data, "activity">>(key: K, next: Data[K], log?: { action: string; detail?: string }) => Promise<boolean>;
  toast: (text: string, kind?: "ok" | "err") => void;
  toasts: Toast[];
};

const C = createContext<Ctx>(null as unknown as Ctx);
export const useAdmin = () => useContext(C);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Data>(EMPTY);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const dataRef = useRef(data);
  dataRef.current = data;

  const toast = useCallback((text: string, kind: "ok" | "err" = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setAuthed(false);
    setData(EMPTY);
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const [bookings, blocked, prices, hosts, gallery, images, pricing, reviews, messages, settings, activity] = await Promise.all([
        api<Booking[]>(PATH.bookings), api<string[]>(PATH.blocked), api<Record<string, number>>(PATH.prices),
        api<Host[]>(PATH.hosts), api<GalleryItem[]>(PATH.gallery), api<Record<string, string>>(PATH.images), api<Pricing>(PATH.pricing), api<Review[]>(PATH.reviews),
        api<Message[]>(PATH.messages), api<Settings>(PATH.settings), api<Activity[]>("/admin/activity"),
      ]);
      setData({ bookings, blocked, prices, hosts, gallery, images, pricing, reviews, messages, settings: { ...EMPTY.settings, ...settings }, activity });
      setAuthed(true);
    } catch (e) {
      if ((e as { status?: number }).status === 401) logout();
      else toast("Could not reach the server. Is the backend running?", "err");
    } finally {
      setLoading(false);
    }
  }, [logout, toast]);

  useEffect(() => {
    if (getToken()) reload().finally(() => setReady(true));
    else setReady(true);
  }, [reload]);

  const login = useCallback(async (password: string) => {
    try {
      const r = await api<{ token: string }>("/admin/login", { method: "POST", body: JSON.stringify({ password }) });
      setToken(r.token);
      await reload();
      return true;
    } catch {
      return false;
    }
  }, [reload]);

  const save: Ctx["save"] = useCallback(async (key, next, log) => {
    const prev = dataRef.current[key];
    setData((d) => ({ ...d, [key]: next }));
    try {
      await api(PATH[key], { method: "PUT", body: JSON.stringify(next) });
      if (log) {
        const entry = await api<Activity>("/admin/activity", { method: "POST", body: JSON.stringify(log) }).catch(() => null);
        if (entry) setData((d) => ({ ...d, activity: [entry, ...d.activity] }));
      }
      return true;
    } catch (e) {
      setData((d) => ({ ...d, [key]: prev }));
      if ((e as { status?: number }).status === 401) logout();
      else toast((e as Error).message || "Save failed", "err");
      return false;
    }
  }, [logout, toast]);

  return (
    <C.Provider value={{ ready, authed, loading, data, login, logout, reload, save, toast, toasts }}>
      {children}
    </C.Provider>
  );
}
