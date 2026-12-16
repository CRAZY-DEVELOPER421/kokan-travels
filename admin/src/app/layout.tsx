import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AdminProvider } from "@/lib/store";
import Shell from "@/components/admin/Shell";
import DevTools from "@/components/DevTools";

export const metadata: Metadata = {
  title: "KokanGhar — Admin",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#3a2216" };

export default function RootLayout({ children }: { children: ReactNode }) {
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
        <AdminProvider>
          <Shell>{children}</Shell>
        </AdminProvider>
        <DevTools />
      </body>
    </html>
  );
}
