import type { Metadata } from "next";
import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://logistics-barkat.vercel.app"),
  title: {
    default: "Payload — Worldwide Goods Shipping & Logistics Platform",
    template: "%s | Payload Logistics",
  },
  description:
    "Payload is a modern container handling, freight forwarding, and intelligent logistics management platform delivering fast, secure worldwide transport solutions.",
  keywords: [
    "Logistics",
    "Freight Forwarding",
    "Container Shipping",
    "Cargo Tracking",
    "Supply Chain",
    "Iveco Stralis",
    "Transport Management",
    "Payload Logistics",
    "Next.js",
    "Tailwind CSS",
    "Framer Motion",
  ],
  authors: [{ name: "Barkat Ullah", url: "https://github.com/Barkat-Ullah" }],
  creator: "Barkat Ullah",
  publisher: "Payload",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://logistics-barkat.vercel.app",
    siteName: "Payload Logistics",
    title: "Payload — Worldwide Goods Shipping & Logistics Platform",
    description:
      "Modern container handling, intelligent telemetry, and reliable worldwide freight forwarding solutions.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Payload Logistics Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payload — Worldwide Goods Shipping & Logistics Platform",
    description:
      "Modern container handling, intelligent telemetry, and reliable worldwide freight forwarding solutions.",
    images: ["/images/logo.png"],
    creator: "@payload",
  },
  icons: {
    icon: "/favicon.ico",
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
      className={`${dmSerifDisplay.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans bg-[#F3DFD3] text-[#1A1A1A] selection:bg-[#F0501C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
