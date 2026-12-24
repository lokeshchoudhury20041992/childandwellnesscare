import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { CLINIC_CONFIG } from "@/config/clinic";
import "./globals.css";

// Closest free Google Font match to Skin Laundry's measured "Apris" (300/400 editorial serif)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Closest free Google Font match to Skin Laundry's measured "articulat-cf" (400/500/700 neo-grotesque sans)
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: CLINIC_CONFIG.seo.title,
  description: CLINIC_CONFIG.seo.description,
  metadataBase: new URL(CLINIC_CONFIG.siteUrl),
  alternates: {
    canonical: CLINIC_CONFIG.seo.canonical,
  },
  openGraph: {
    title: CLINIC_CONFIG.seo.title,
    description: CLINIC_CONFIG.seo.description,
    url: CLINIC_CONFIG.seo.canonical,
    siteName: CLINIC_CONFIG.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/OPD-2.jpg",
        width: 1600,
        height: 1624,
        alt: "Dr. Sovana Hoque caring for a baby at Child and Wellness Care, Newtown, Kolkata",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const medicalClinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC_CONFIG.name,
    url: CLINIC_CONFIG.siteUrl,
    email: CLINIC_CONFIG.email,
    telephone: CLINIC_CONFIG.phones.primary.display,
    image: `${CLINIC_CONFIG.siteUrl}/images/OPD-2.jpg`,
    logo: `${CLINIC_CONFIG.siteUrl}${CLINIC_CONFIG.logo.src}`,
    medicalSpecialty: ["Pediatrics", "Neonatology", "InternalMedicine"],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_CONFIG.address.streetAddress,
      addressLocality: CLINIC_CONFIG.address.locality,
      addressRegion: CLINIC_CONFIG.address.region,
      postalCode: CLINIC_CONFIG.address.postalCode,
      addressCountry: CLINIC_CONFIG.address.country,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: CLINIC_CONFIG.google.rating,
      reviewCount: CLINIC_CONFIG.google.reviewCount,
      bestRating: 5,
    },
    sameAs: [
      CLINIC_CONFIG.socials.facebook,
      CLINIC_CONFIG.socials.youtube,
      CLINIC_CONFIG.google.profileUrl,
    ],
    physician: [
      {
        "@type": "Physician",
        name: "Dr. Sovana Hoque",
        medicalSpecialty: ["Pediatrics", "Neonatology"],
        url: CLINIC_CONFIG.routes.doctors,
      },
      {
        "@type": "Physician",
        name: "Dr. Murshed Alam",
        medicalSpecialty: ["InternalMedicine"],
        url: CLINIC_CONFIG.routes.adultCare,
      },
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-white text-navy antialiased selection:bg-sky selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[4px] focus:bg-navy focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalClinicSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
