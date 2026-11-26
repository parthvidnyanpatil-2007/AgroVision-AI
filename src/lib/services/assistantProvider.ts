import {
  ASSISTANT_FALLBACK_REPLY,
  ASSISTANT_KNOWLEDGE_BASE,
} from "@/lib/data/assistant-knowledge";
import type { AssistantReply } from "@/types";

export interface AssistantAskOptions {
  simulateError?: boolean;
}

export interface AssistantProvider {
  readonly mode: "demo";
  ask(question: string, options?: AssistantAskOptions): Promise<AssistantReply>;
}

export class AssistantServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssistantServiceError";
  }
}

/**
 * Built-in keyword-matching assistant backed by safe general agricultural guidance.
 */
export class DemoAssistantProvider implements AssistantProvider {
  readonly mode = "demo" as const;

  async ask(
    question: string,
    options?: AssistantAskOptions
  ): Promise<AssistantReply> {
    await new Promise((resolve) => setTimeout(resolve, 750));

    if (options?.simulateError) {
      throw new AssistantServiceError(
        "Simulated assistant connection interruption. Please retry your message."
      );
    }

    const normalized = question.toLowerCase();
    let bestMatch = null as (typeof ASSISTANT_KNOWLEDGE_BASE)[number] | null;
    let bestScore = 0;

    for (const entry of ASSISTANT_KNOWLEDGE_BASE) {
      let score = 0;
      for (const keyword of entry.keywords) {
        if (normalized.includes(keyword)) {
          score += 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = entry;
      }
    }

    if (bestMatch && bestScore > 0) {
      return {
        content: bestMatch.answer,
        matchedTopic: bestMatch.topic,
        isDemo: true,
      };
    }

    return {
      content: ASSISTANT_FALLBACK_REPLY,
      matchedTopic: "General Platform Guidance",
      isDemo: true,
    };
  }
}
