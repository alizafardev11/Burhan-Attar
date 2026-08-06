import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./global.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLdOrg } from "@/components/seo/JsonLdOrg";
import { STORE_CONFIG } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alburhanstore.pk"),
  title: {
    default: `${STORE_CONFIG.fullName} | Islamic Caps, Alcohol-Free Attars, Rumal & Shawls in Pakistan`,
    template: `%s | ${STORE_CONFIG.name}`,
  },
  description:
    "Buy authentic Turkish Velvet Kufi Caps, 100% pure alcohol-free concentrated attars, Egyptian cotton rumals, and handwoven Kashmiri Pashmina shawls across Pakistan. Cash on Delivery available.",
  keywords: [
    "Islamic Caps Pakistan",
    "Turkish Kufi Lahore",
    "Alcohol Free Attar Pakistan",
    "Pure Musk Oil",
    "Oud Attar Karachi",
    "Kashmiri Pashmina Shawl Pakistan",
    "Islamic Store Islamabad",
    "Cash on Delivery Attar",
    "Al-Burhan Store",
  ],
  authors: [{ name: STORE_CONFIG.fullName }],
  creator: STORE_CONFIG.fullName,
  publisher: STORE_CONFIG.fullName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: STORE_CONFIG.fullName,
    description: STORE_CONFIG.tagline,
    url: "https://alburhanstore.pk",
    siteName: STORE_CONFIG.name,
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/images/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: STORE_CONFIG.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: STORE_CONFIG.fullName,
    description: STORE_CONFIG.tagline,
    images: ["/images/hero-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <head>
        <JsonLdOrg />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
