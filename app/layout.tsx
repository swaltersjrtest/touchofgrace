import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://touch-of-grace.vercel.app"),
  title: "Touch of Grace | Therapeutic Massage, Wherever You Exhale Best",
  description: "Restorative massage in a peaceful private home studio or brought to the comfort of your home.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Touch of Grace Therapeutic Massage",
    description: "Private studio and in-home massage shaped around what your body needs.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 912, alt: "Touch of Grace - Return to yourself" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Touch of Grace Therapeutic Massage",
    description: "Private studio and in-home massage shaped around what your body needs.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>;
}
