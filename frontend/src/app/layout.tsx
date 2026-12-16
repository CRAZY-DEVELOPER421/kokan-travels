import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";
import DevTools from "@/components/DevTools";

export const metadata: Metadata = {
  title: "KokanGhar — कोकण बघायला नाही… जगायला या | 3-Day Authentic Konkan Village Experience",
  description:
    "KokanGhar — तीन दिवस. एक घर. एक गाव. Live real Konkan life for 3 days: tiled-roof homestay, chulha food, farm, fishing village, sea and aaji's stories. कोकण आपलंच आहे.",
  openGraph: {
    title: "KokanGhar — कोकण बघायला नाही… जगायला या",
    description: "Live real Konkan village life for 3 days. कोकण आपलंच आहे.",
    images: ["/images/hero-house.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#3a2216" };

async function loadImages(): Promise<Record<string, string>> {
  try {
    const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
    const res = await fetch(`${base}/api/images`, { cache: "no-store" });
    return res.ok ? await res.json() : {};
  } catch {
    return {};
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const images = await loadImages();
  return (
    <html lang="mr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Mukta:wght@300;400;500;600;700&family=Tiro+Devanagari+Marathi:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <Shell images={images}>{children}</Shell>
        <DevTools />
      </body>
    </html>
  );
}
