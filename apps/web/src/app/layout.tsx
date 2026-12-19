import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lowkee.com"),
  title: "Lowkee — AI business manager for D2C brands",
  description:
    "Lowkee watches your numbers, finds where money is slipping away, and drafts the fix. You approve.",
  openGraph: {
    title: "Lowkee — AI business manager for D2C brands",
    description:
      "It watches your numbers, finds where money is slipping away, and drafts the fix.",
    url: "https://lowkee.com",
    siteName: "Lowkee",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSerif.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
