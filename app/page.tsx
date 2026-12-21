import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Startkopf from "@/components/home/Startkopf";
import Wandel from "@/components/home/Wandel";
import Produkt from "@/components/home/Produkt";
import Leistungen from "@/components/home/Leistungen";
import Ablauf from "@/components/home/Ablauf";
import WerDahinter from "@/components/home/WerDahinter";
import FuerWen from "@/components/home/FuerWen";
import Fragen from "@/components/home/Fragen";
import Schluss from "@/components/home/Schluss";
import Lauf from "@/components/home/Lauf";
import Ratgeber from "@/components/home/Ratgeber";
import { COMPANY } from "@/lib/company";
import { SITE_TITLE } from "@/lib/seo";
import "./start.css";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  alternates: { canonical: "/" },
};

/* Browserleiste am Handy im Ton des dunklen Anfangs */
export const viewport: Viewport = { themeColor: "#060b16" };

/* Name der Website für Google (gehört laut Google nur auf die Startseite) */
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${COMPANY.url}/#website`,
  name: COMPANY.brand,
  alternateName: "qontex.de",
  url: `${COMPANY.url}/`,
  inLanguage: "de",
  publisher: { "@id": `${COMPANY.url}/#organization` },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="lichtwelt bg-night-deep outline-none">
        <Startkopf />
        <Wandel />
        <Produkt />
        <Leistungen />
        <Ablauf />
        <WerDahinter />
        <FuerWen />
        <Ratgeber />
        <Fragen />
        <Schluss />
      </main>
      <Footer />
      <Lauf />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
    </>
  );
}
