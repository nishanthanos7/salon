import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "New Royal Beauty & Unisex Salon — Luxury Beauty Experience",
  description:
    "Where beauty meets royalty. Luxury bridal makeup, hair transformations, nail art, keratin, nanoplastia and more in New Baneshwor, Kathmandu.",
  keywords: [
    "salon kathmandu",
    "bridal makeup nepal",
    "new baneshwor salon",
    "luxury beauty parlor",
    "hair color kathmandu",
    "nail art kathmandu",
    "new royal beauty",
  ],
  openGraph: {
    title: "New Royal Beauty & Unisex Salon",
    description:
      "Luxury bridal, hair, nails & makeover studio in New Baneshwor, Kathmandu.",
    type: "website",
    locale: "en_NP",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-ivory">
        {children}
      </body>
    </html>
  );
}
