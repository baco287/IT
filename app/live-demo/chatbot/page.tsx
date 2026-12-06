import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import ChatPosteingang from "@/components/live-demo/ChatPosteingang";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: KI-Chatbot für Instagram und WhatsApp",
  description: "Chat-Posteingang zum Ausprobieren: KI beantwortet Kundenfragen auf Instagram und WhatsApp, das Team gibt Entwürfe frei. Mit Beispieldaten.",
  path: "/live-demo/chatbot/",
  noindex: true,
});

export default function ChatbotDemoPage() {
  return (
    <Shell bereich="chatbot" titel="Chat-Posteingang" untertitel="Instagram und WhatsApp an einem Ort · die KI antwortet, das Team behält den Überblick" breit>
      <ChatPosteingang />
    </Shell>
  );
}
