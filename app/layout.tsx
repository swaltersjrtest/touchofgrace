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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://touchofgrace.vercel.app"),
  title: "Embodied Grace Massage | The Remembering Room",
  description: "Massage offerings rooted in deep listening, acceptance, and grace, available in The Remembering Room or your home.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Embodied Grace Massage | The Remembering Room",
    description: "Deeply attentive massage in a peaceful private studio or the comfort of your home.",
    type: "website",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Embodied Grace Massage - Remember your wholeness" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Embodied Grace Massage | The Remembering Room",
    description: "Deeply attentive massage in a peaceful private studio or the comfort of your home.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>;
}
