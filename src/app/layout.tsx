import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { STUDIO_NAME } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STUDIO_NAME} — Art & Illustration`,
  description:
    "Original artwork, digital illustration, commissions, fine art prints, private lessons, and workshops. Premium independent studio.",
  keywords: [
    "art studio",
    "illustration",
    "commissions",
    "fine art prints",
    "private art lessons",
    "workshops",
  ],
  openGraph: {
    title: `${STUDIO_NAME} — Art & Illustration`,
    description:
      "Original artwork, digital illustration, commissions, prints, and studio teaching.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO_NAME} — Art & Illustration`,
    description:
      "Original artwork, digital illustration, commissions, prints, and studio teaching.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        {children}
      </body>
    </html>
  );
}
