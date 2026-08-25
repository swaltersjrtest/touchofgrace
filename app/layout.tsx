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
  title: "Rasa Room Bodywork | Studio + In-Home Sessions",
  description: "Thoughtful, personalized bodywork for rest, recovery, mobility, and pain support in a private studio or your home.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Rasa Room Bodywork | Come Home to Your Body",
    description: "Personalized bodywork in a private studio or the comfort of your home.",
    type: "website",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Rasa Room Bodywork - Come home to your body" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasa Room Bodywork | Come Home to Your Body",
    description: "Personalized bodywork in a private studio or the comfort of your home.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>;
}
