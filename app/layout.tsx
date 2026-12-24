import type { Metadata, Viewport } from "next";
import { Archivo, Nanum_Pen_Script } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import { AREA_SERVED, COMPANY, PROFILE, SITE_DESCRIPTION } from "@/lib/company";
import { OG_IMAGE, SITE_TITLE } from "@/lib/seo";

/* Eine Schriftfamilie mit verstellbarer Breite: Fließtext normal, Überschriften und
   Wortmarke breiter. Wird beim Build lokal eingebunden, keine Verbindung zu Google. */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

/* Handschrift nur für die Notizzettel (Konzept „Von Zettel zu System“, DESIGN.md) */
const hand = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: SITE_TITLE,
    template: "%s | QonteX",
  },
  description: SITE_DESCRIPTION,
  applicationName: "QonteX",
  formatDetection: { telephone: false },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "de_DE",
    siteName: "QonteX",
    url: "/",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
  // Bing Webmaster Tools (Besitznachweis, nicht entfernen)
  verification: { other: { "msvalidate.01": "A8B141E532AC2EEA6099E8CC48E6FCD7" } },
};

/* Strukturierte Daten – ausschließlich echte Unternehmensangaben. Bewusst „Organization“ und
   nicht „LocalBusiness/ProfessionalService“: Es gibt kein Ladengeschäft mit Kundenverkehr. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${COMPANY.url}/#organization`,
  name: COMPANY.brand,
  url: `${COMPANY.url}/`,
  logo: `${COMPANY.url}/images/logo-qontex.png`,
  description: SITE_DESCRIPTION,
  email: COMPANY.email,
  telephone: COMPANY.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.zip,
    addressLocality: COMPANY.city,
    addressCountry: COMPANY.country,
  },
  areaServed: AREA_SERVED,
  sameAs: PROFILE,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: COMPANY.phoneE164,
    email: COMPANY.email,
    availableLanguage: "de",
  },
  knowsAbout: [
    "Künstliche Intelligenz",
    "KI-Agenten",
    "Prozessautomatisierung",
    "Digitalisierung",
    "Webentwicklung",
    "Softwareentwicklung",
    "Suchmaschinenoptimierung",
    "Marketingautomatisierung",
  ],
  parentOrganization: { "@type": "Organization", name: COMPANY.legalName },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${archivo.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        {/* Vor dem ersten Bild: Klassen für „JS aktiv“ und „Bewegung erlaubt“ (Zustände im Seitenkopf) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'document.documentElement.classList.add("js");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")',
          }}
        />
      </head>
      <body>
        {/* Sprunglink für Tastatur- und Screenreader-Nutzer – erst bei Fokus sichtbar */}
        <a
          href="#inhalt"
          className="fixed left-4 top-3 z-[100] -translate-y-[200%] rounded-lg bg-night px-5 py-3 text-[15px] font-semibold text-white transition-transform duration-200 focus:translate-y-0 motion-reduce:transition-none"
        >
          Zum Inhalt springen
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <PageTransition />
      </body>
    </html>
  );
}
