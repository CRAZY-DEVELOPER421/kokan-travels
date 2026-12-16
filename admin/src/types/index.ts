export type Booking = {
  id: string;
  createdAt: string;
  pkg: string;
  pkgName: string;
  date: string;
  adults: number;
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
  paymentStatus: "Pending" | "Deposit paid" | "Paid in full" | "Refunded";
  status: "Confirmed" | "Completed" | "Cancelled";
  host?: string;
};

export type Host = { id: string; name: string; place: string; rooms: number; phone: string; active: boolean };

export const MAX_GUESTS_PER_DAY = 14;
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
