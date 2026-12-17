"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { GALLERY, PACKAGES, setWaNumber, type Pkg } from "@/data/data";
import { api } from "@/lib/api";
import { EMPTY_PRICING, type Pricing } from "@/lib/pricing";

/* ------------------------------------------------------------------
   The website no longer keeps bookings in localStorage. Everything now
   comes from / goes to the backend API (port 5000), which the admin
   panel (port 3001) also uses. The helper names are the same as before
   so the components behave exactly as in the original build.
------------------------------------------------------------------- */
export type Booking = {
  id: string;
  createdAt: string;
  pkg: string;
  pkgName: string;
  date: string;
  adults: number;
  children: number;
  seniors?: number;
  name: string;
  phone: string;
  email: string;
  food: string;
  allergies: string;
  pickup: string;
  pickupDetail: string;
  content: string;
  extras: string[];
  total: number;
  paid: number;
  payMethod: string;
  paymentStatus: "Pending" | "Deposit paid" | "Paid in full" | "Refunded";
  status: "Confirmed" | "Completed" | "Cancelled";
  host?: string;
};

export type Host = { id: string; name: string; place: string; rooms: number; phone: string; active: boolean };

export type GalleryPhoto = { id: string; url: string; caption: string; category: string; ratio?: string };
export type PublicReview = { id: string; name: string; place: string; rating: number; text: string };
export type Contact = { businessName?: string; phone?: string; whatsapp?: string; email?: string; address?: string };

type Availability = {
  blocked: string[];
  counts: Record<string, number>;
  prices: Record<string, number>;
  host: Host | null;
  maxGuestsPerDay?: number;
  bookingsOpen?: boolean;
  contact?: Contact;
  pricing?: Pricing;
};

let avail: Availability = { blocked: [], counts: {}, prices: {}, host: null };

export async function refreshAvailability() {
  try {
    avail = await api<Availability>("/availability");
    setWaNumber(avail.contact?.whatsapp);
    window.dispatchEvent(new Event("kg-avail"));
  } catch {
    /* backend offline: site keeps working with defaults */
  }
}

export const getPricing = (): Pricing => avail.pricing ?? EMPTY_PRICING;
export const maxGuests = () => avail.maxGuestsPerDay ?? 14;
export const getContact = (): Contact => avail.contact ?? {};
export const bookingsOpen = () => avail.bookingsOpen !== false;
export const getBlocked = () => avail.blocked;
export const getPrices = () => avail.prices;
export const getHosts = (): Host[] => (avail.host ? [avail.host] : []);
export const dayBookedCount = (date: string) => avail.counts[date] ?? 0;
export const MAX_GUESTS_PER_DAY = 14;

export async function addBooking(b: Booking) {
  await api<Booking>("/bookings", { method: "POST", body: JSON.stringify(b) });
  await refreshAvailability();
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export function usePackages(): Pkg[] {
  const [prices, setPrices] = useState(getPrices());
  useEffect(() => {
    const h = () => setPrices(getPrices());
    window.addEventListener("kg-avail", h);
    return () => window.removeEventListener("kg-avail", h);
  }, []);
  return PACKAGES.map((p) => ({ ...p, price: prices[p.id] ?? p.price }));
}

/** Live pricing (per-age rates and group packages) managed in the admin panel. */
export function usePricing(): Pricing {
  const [pricing, setPricing] = useState<Pricing>(getPricing());
  useEffect(() => {
    const h = () => setPricing(getPricing());
    window.addEventListener("kg-avail", h);
    return () => window.removeEventListener("kg-avail", h);
  }, []);
  return pricing;
}

/* ------------------------------------------------------------------ */
export type BookingInit = { pkg?: string; content?: string; adults?: number; seniors?: number; children?: number; food?: string; note?: string } | undefined;

type Ctx = {
  bookingOpen: boolean;
  bookingInit: BookingInit;
  openBooking: (init?: BookingInit) => void;
  closeBooking: () => void;
  gallery: GalleryPhoto[] | null;
  reviews: PublicReview[];
  contact: Contact;
  galleryFilter: string;
  setGalleryFilter: (f: string) => void;
};

const StoreCtx = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(StoreCtx);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bookingOpen, setOpen] = useState(false);
  const [bookingInit, setInit] = useState<BookingInit>();
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [gallery, setGallery] = useState<GalleryPhoto[] | null>(null);
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [contact, setContact] = useState<Contact>({});

  useEffect(() => {
    // photos and reviews come from the database (managed in the admin panel)
    api<GalleryPhoto[]>("/gallery")
      .then(setGallery)
      .catch(() => setGallery(GALLERY.map((g, i) => ({ id: "f" + i, url: g.src, caption: g.cap, category: g.cat, ratio: g.ratio }))));
    api<PublicReview[]>("/reviews").then(setReviews).catch(() => {});
    const h = () => setContact({ ...getContact() });
    window.addEventListener("kg-avail", h);
    return () => window.removeEventListener("kg-avail", h);
  }, []);

  useEffect(() => {
    refreshAvailability();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = bookingOpen ? "hidden" : "";
  }, [bookingOpen]);

  const openBooking = useCallback((init?: BookingInit) => {
    refreshAvailability();
    setInit(init);
    setOpen(true);
  }, []);
  const closeBooking = useCallback(() => setOpen(false), []);

  return (
    <StoreCtx.Provider value={{ bookingOpen, bookingInit, openBooking, closeBooking, gallery, reviews, contact, galleryFilter, setGalleryFilter }}>
      {children}
    </StoreCtx.Provider>
  );
}
