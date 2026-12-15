import type { Metadata } from "next";
import { Dancing_Script, Bree_Serif, DM_Sans, Source_Serif_4 } from "next/font/google";
import { MarketingFrame } from "@/components/marketing/MarketingFrame";
import "./globals.css";
import "./marketing.css";

const dancingScript = Dancing_Script({
  variable: "--font-brittany",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const breeSerif = Bree_Serif({
  variable: "--font-bree-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const dmSans = DM_Sans({
  variable: "--font-product-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-soft-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Rest & Rx | Wellness for the people who care",
    template: "%s · Rest & Rx",
  },
  description:
    "A physician-founded wellness app for healthcare professionals and students. Curated resources, exclusive perks, daily encouragement, and community that understands your life.",
  keywords:
    "healthcare burnout, wellness app, physician wellness, healthcare professionals, self-care, Dr. Helene Okpere, Rest and Rx",
  openGraph: {
    title: "Rest & Rx | Wellness for the people who care",
    description:
      "Healthcare takes care of everyone. Rest & Rx takes care of them.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dancingScript.variable} ${breeSerif.variable} ${dmSans.variable} ${sourceSerif.variable}`}
    >
      <body className={dmSans.className} style={{ minHeight: "100vh" }}>
        <MarketingFrame>{children}</MarketingFrame>
      </body>
    </html>
  );
}
