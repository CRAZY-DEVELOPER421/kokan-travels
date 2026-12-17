export type PaymentStatus = "Pending" | "Deposit paid" | "Paid in full" | "Refunded";
export type BookingStatus = "Confirmed" | "Completed" | "Cancelled";

export type Booking = {
  id: string;
  createdAt: string;
  pkg: string;
  pkgName: string;
  date: string;
  adults: number;
  seniors?: number;
  children: number;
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
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  host?: string;
  notes?: string;
};

export type Rates = { adult: number; senior: number; child: number };
export type GroupPkg = { id: string; pkg: string; name: string; size: number; price: number; childrenFree: boolean };
export type Pricing = { packages: Record<string, Rates>; groups: GroupPkg[] };
export const AGE_LABEL = { adult: "Adult (14 to 60)", senior: "Senior (above 60)", child: "Child (below 14)" } as const;

export type Host = { id: string; name: string; place: string; rooms: number; phone: string; active: boolean };
export type GalleryItem = { id: string; url: string; caption: string; category: string; visible: boolean; ratio?: string };
export type Review = { id: string; name: string; place: string; rating: number; text: string; approved: boolean; at: string };
export type Message = { id: string; at: string; name: string; phone: string; message: string; status: "New" | "Replied" | "Closed" };
export type Activity = { id: string; at: string; action: string; detail: string };
export type Settings = {
  businessName: string; phone: string; whatsapp: string; email: string; address: string;
  maxGuestsPerDay: number; depositPercent: number; bookingsOpen: boolean;
};

export const GALLERY_CATEGORIES = ["Home", "Food", "Farm", "Sea", "People", "Culture", "Guests"];
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const guestsOf = (b: Booking) => b.adults + b.children + (b.seniors ?? 0);
export const balanceOf = (b: Booking) => (b.status === "Cancelled" ? 0 : Math.max(0, b.total - b.paid));
