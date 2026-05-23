import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AION Drops Events",
  description:
    "A futuristic map-first event discovery platform for live drops, pop-ups, local offers, and city signals.",
  openGraph: {
    title: "AION Drops Events",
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
