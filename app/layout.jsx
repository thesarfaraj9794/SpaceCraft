import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { images } from "@/data/images";
import { services } from "@/data/services";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import MotionProvider from "@/components/layout/MotionProvider";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const title = `${siteConfig.name} | Luxury Interior Design & Fit-Out Company in Dubai`;

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name} – Interior Design Dubai`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "interior design Dubai",
    "luxury interior design UAE",
    "interior fit-out Dubai",
    "villa interior design Dubai",
    "penthouse interior design",
    "commercial interior design Dubai",
    "hospitality interior design UAE",
    "interior design company Dubai",
    "3D interior visualization Dubai",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [{ url: images.hero, width: 2400, height: 1600, alt: "Luxury living room interior by " + siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: [images.hero],
  },
  robots: { index: true, follow: true },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": siteConfig.address.city,
    "geo.position": `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
    ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
  },
};

export const viewport = {
  themeColor: "#20211F",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${siteConfig.url}/#business`,
  name: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  image: images.hero,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "$$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.city,
    addressRegion: "Dubai",
    addressCountry: siteConfig.address.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  sameAs: Object.values(siteConfig.social),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior Design Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${siteConfig.url}/services/${s.slug}` },
    })),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-ivory antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <noscript>
          <style>{"#preloader{display:none}"}</style>
        </noscript>
        <MotionProvider>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
