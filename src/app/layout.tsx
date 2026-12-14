import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContacts } from "@/components/FloatingContacts";
import { MotionProvider } from "@/components/MotionPrimitives";
import { LocalBusinessSchema } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071D3B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Aastik Facility Management Services | Whitefield, Bangalore",
    template: "%s | Aastik Facility Management Services",
  },
  description:
    "Aastik Facility Management Services offers housekeeping, security, gardening, apartment maintenance, property management and deep cleaning services in Whitefield, Bangalore. Contact us for a quotation.",
  keywords: [
    "Facility management services in Bangalore",
    "Facility management company in Whitefield",
    "Housekeeping services in Whitefield",
    "Security services in Bangalore",
    "Apartment maintenance services in Bangalore",
    "Property management services in Whitefield",
    "Commercial cleaning services in Bangalore",
    "Residential deep cleaning in Whitefield",
    "Carpet cleaning services in Bangalore",
    "Gardening services in Whitefield",
    "Aastik Facility Management Services Chittoor",
    "Facility management services Whitefield Bangalore Andhra Pradesh",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.businessName,
    title: "Aastik Facility Management Services | Whitefield, Bangalore",
    description:
      "Aastik Facility Management Services offers housekeeping, security, gardening, apartment maintenance, property management and deep cleaning services in Whitefield, Bangalore.",
    images: [
      {
        url: "/images/hero-commercial.webp",
        width: 1200,
        height: 675,
        alt: "Aastik Facility Management Services in Whitefield, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aastik Facility Management Services | Whitefield, Bangalore",
    description:
      "Comprehensive residential and commercial facility management solutions in Whitefield, Bengaluru.",
    images: ["/images/hero-commercial.webp"],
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
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#142033] antialiased selection:bg-[#0866C6] selection:text-white">
        <LocalBusinessSchema />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#071D3B] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingContacts />
        </MotionProvider>
      </body>
    </html>
  );
}
