import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Startkopf from "@/components/home/Startkopf";
import Wandel from "@/components/home/Wandel";
import Leistungen from "@/components/home/Leistungen";
import Ablauf from "@/components/home/Ablauf";
import WerDahinter from "@/components/home/WerDahinter";
import FuerWen from "@/components/home/FuerWen";
import Fragen from "@/components/home/Fragen";
import Schluss from "@/components/home/Schluss";
import Lauf from "@/components/home/Lauf";
import "./start.css";

export const metadata: Metadata = {
  title: { absolute: "QonteX – IT-Lösungen und KI-Automatisierung für Unternehmen" },
  alternates: { canonical: "/" },
};

/* Browserleiste am Handy im Ton des dunklen Anfangs */
export const viewport: Viewport = { themeColor: "#060b16" };

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="lichtwelt bg-night-deep outline-none">
        <Startkopf />
        <Wandel />
        <Leistungen />
        <Ablauf />
        <WerDahinter />
        <FuerWen />
        <Fragen />
        <Schluss />
      </main>
      <Footer />
      <Lauf />
    </>
  );
}
