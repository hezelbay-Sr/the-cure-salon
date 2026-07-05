import type { Metadata } from "next";
import "./globals.css";
import { salon } from "@/data/salon";

export const metadata: Metadata = {
  title: `${salon.name} — ${salon.contact.city}`,
  description: `${salon.subTagline}. Book your appointment online in under a minute.`,
  keywords: `beauty salon ${salon.contact.city}, facial, hair salon, nail salon, lashes, massage`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
