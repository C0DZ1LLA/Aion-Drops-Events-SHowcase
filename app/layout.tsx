import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AION Drops Events — Showcase",
  description:
    "Public-safe showcase for a futuristic event discovery map built with Next.js, PostgreSQL, Firebase Auth, Prisma, and MapLibre.",
  openGraph: {
    title: "AION Drops Events — Showcase",
    description:
      "A location-based drops and events platform for creators, pop-ups, local offers, and live discovery.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
