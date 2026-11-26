import type { Metadata } from "next";
import { AssistantView } from "@/components/assistant/AssistantView";

export const metadata: Metadata = {
  title: "AI Farming Assistant",
  description:
    "Ask general farming questions in a structured Q&A workspace backed by a built-in agricultural knowledge base.",
};

export default function AssistantPage() {
  return <AssistantView />;
}
