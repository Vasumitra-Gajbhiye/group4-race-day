import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Group 04 · Race Day — Baseline → Endline",
  description: "Group 4 fitness assessment: what moved, what didn't, and what we'd train next.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
