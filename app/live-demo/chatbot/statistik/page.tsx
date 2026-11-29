import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import ChatStatistik from "@/components/live-demo/ChatStatistik";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: Chatbot-Statistik",
  description: "Was der KI-Chatbot übernimmt, wie schnell er antwortet, was er kostet und was er vom Team lernt. Mit Beispieldaten.",
  path: "/live-demo/chatbot/statistik/",
  noindex: true,
});

export default function ChatbotStatistikPage() {
  return (
    <Shell bereich="chatbot" titel="Chatbot-Statistik" untertitel="Letzte 30 Tage · was der Bot übernimmt und was er kostet">
      <ChatStatistik />
    </Shell>
  );
}
