"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  Bot,
  MessageSquarePlus,
  Send,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { SUGGESTED_ASSISTANT_QUESTIONS } from "@/lib/data/assistant-knowledge";
import { assistantProvider } from "@/lib/services";
import type { AssistantConversation, AssistantMessage } from "@/types";
import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion";
import {
  Badge,
  Button,
  DemoBadge,
  ErrorState,
  GlassCard,
} from "@/components/ui";

const STORAGE_KEY = "agrovision_assistant_conversations_v1";
const MAX_CHARS = 500;
let sequenceCounter = 0;

function nextId(prefix: string): string {
  sequenceCounter += 1;
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${sequenceCounter}`;
}

function createConversation(title = "New farming chat"): AssistantConversation {
  return {
    id: nextId("chat"),
    title,
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}

function createMessage(
  role: "user" | "assistant",
  content: string,
  extra?: { isDemo?: boolean; matchedTopic?: string }
): AssistantMessage {
  return {
    id: nextId(role === "user" ? "msg-u" : "msg-a"),
    role,
    content,
    createdAt: new Date().toISOString(),
    ...extra,
  };
}

const INITIAL_CONVERSATION: AssistantConversation = {
  id: "chat-initial",
  title: "New farming chat",
  updatedAt: "2026-11-26T00:00:00.000Z",
  messages: [],
};

export function AssistantView() {
  const prefersReduced = useReducedMotion();
  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const [conversations, setConversations] = useState<AssistantConversation[]>(
    () => [INITIAL_CONVERSATION]
  );
  const [activeId, setActiveId] = useState<string>(INITIAL_CONVERSATION.id);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorInfo, setErrorInfo] = useState<{
    message: string;
    failedQuestion: string;
  } | null>(null);
  const [simulateNextError, setSimulateNextError] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage inside try/catch asynchronously after mount
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AssistantConversation[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setConversations(parsed);
            setActiveId(parsed[0].id);
          }
        }
      } catch {
        // Ignore storage access or parse failures safely
      } finally {
        if (active) {
          setHydrated(true);
        }
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist to localStorage inside try/catch
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [conversations, hydrated]);

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [activeConversation?.messages.length, isTyping, prefersReduced]);

  const handleNewChat = () => {
    const next = createConversation();
    setConversations((prev) => [next, ...prev]);
    setActiveId(next.id);
    setErrorInfo(null);
  };

  const handleDeleteChat = (id: string) => {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (remaining.length === 0) {
        const fresh = createConversation();
        setActiveId(fresh.id);
        return [fresh];
      }
      if (activeId === id) {
        setActiveId(remaining[0].id);
      }
      return remaining;
    });
    setErrorInfo(null);
  };

  const sendMessage = async (
    rawText: string,
    options?: { skipAddingUserMsg?: boolean; forceSuccess?: boolean }
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping || !activeConversation) return;
    if (trimmed.length > MAX_CHARS) return;

    const targetId = activeConversation.id;
    setErrorInfo(null);

    if (!options?.skipAddingUserMsg) {
      const userMessage = createMessage("user", trimmed);

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetId) return conv;
          const isFirst = conv.messages.length === 0;
          return {
            ...conv,
            title: isFirst
              ? trimmed.slice(0, 38) + (trimmed.length > 38 ? "..." : "")
              : conv.title,
            updatedAt: new Date().toISOString(),
            messages: [...conv.messages, userMessage],
          };
        })
      );
      setDraft("");
    }

    setIsTyping(true);
    const shouldFail = !options?.forceSuccess && simulateNextError;
    if (shouldFail) {
      setSimulateNextError(false);
    }

    try {
      const reply = await assistantProvider.ask(trimmed, {
        simulateError: shouldFail,
      });

      const assistantMessage = createMessage("assistant", reply.content, {
        isDemo: reply.isDemo,
        matchedTopic: reply.matchedTopic,
      });

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetId
            ? {
                ...conv,
                updatedAt: new Date().toISOString(),
                messages: [...conv.messages, assistantMessage],
              }
            : conv
        )
      );
    } catch (err) {
      setErrorInfo({
        message:
          err instanceof Error
            ? err.message
            : "Assistant service failed to respond.",
        failedQuestion: trimmed,
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(draft);
    }
  };

  return (
    <Container className="py-10 sm:py-14">
      <Reveal>
        <div className="max-w-3xl">
          <DemoBadge
            status="Demo"
            explanation="Demo assistant - answers come from a small built-in knowledge set, not a live AI model."
          />
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            AI Farming Assistant
          </h1>
          <p className="mt-3 text-base text-[#526158]">
            Ask general agronomic questions about irrigation timing, leaf
            symptoms, crop rotation, or soil pH. History is saved locally in
            your browser.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Conversation History Panel */}
        <GlassCard className="flex flex-col p-4 lg:col-span-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#dce4da] pb-3">
            <h2 className="text-sm font-bold text-forest">Conversations</h2>
            <Button size="sm" variant="primary" onClick={handleNewChat}>
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
              New chat
            </Button>
          </div>

          <ul
            aria-label="Conversation history"
            className="mt-3 max-h-[360px] flex-1 space-y-1.5 overflow-y-auto pr-1"
          >
            {conversations.map((conv) => {
              const selected = conv.id === activeConversation?.id;
              return (
                <li
                  key={conv.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                    selected
                      ? "border-emerald bg-emerald/10 font-semibold text-forest"
                      : "border-transparent bg-offwhite/60 text-charcoal hover:border-[#dce4da]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(conv.id);
                      setErrorInfo(null);
                    }}
                    className="flex-1 truncate text-left"
                  >
                    {conv.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteChat(conv.id)}
                    aria-label={`Delete conversation ${conv.title}`}
                    className="rounded-lg p-1 text-[#526158] hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Simulated error toggle so reviewers can verify Retry flow */}
          <div className="mt-4 rounded-xl border border-[#dce4da] bg-offwhite p-3">
            <label className="flex cursor-pointer items-center justify-between gap-2 text-xs font-medium text-charcoal">
              <span className="flex items-center gap-1.5">
                <AlertTriangle
                  className="h-3.5 w-3.5 text-amber-700"
                  aria-hidden="true"
                />
                Simulate next reply error
              </span>
              <input
                type="checkbox"
                checked={simulateNextError}
                onChange={(e) => setSimulateNextError(e.target.checked)}
                className="h-4 w-4 accent-emerald"
              />
            </label>
          </div>
        </GlassCard>

        {/* Chat Thread */}
        <GlassCard className="flex min-h-[540px] flex-col overflow-hidden lg:col-span-8">
          <div className="border-b border-[#dce4da] bg-amber-50/90 px-5 py-3 text-xs font-medium text-amber-950 sm:text-sm">
            Demo assistant - answers come from a small built-in knowledge set,
            not a live AI model.
          </div>

          {/* Suggested questions */}
          <div className="border-b border-[#dce4da] bg-offwhite/60 px-5 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#526158]">
              Suggested questions
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SUGGESTED_ASSISTANT_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isTyping}
                  onClick={() => void sendMessage(q)}
                  className="rounded-full border border-[#dce4da] bg-white px-3 py-1.5 text-xs font-medium text-forest transition hover:border-emerald hover:bg-emerald/8 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto p-5"
          >
            {activeConversation && activeConversation.messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald/12 text-emerald">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-forest">
                  Start a farming question
                </h3>
                <p className="mt-1 max-w-md text-sm text-[#526158]">
                  Click one of the suggested questions above or type your own
                  question below (up to {MAX_CHARS} characters).
                </p>
              </div>
            ) : null}

            <AnimatePresence initial={false}>
              {activeConversation?.messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex gap-3 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser ? (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-forest text-lime">
                        <Bot className="h-4 w-4" aria-hidden="true" />
                      </div>
                    ) : null}

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? "bg-forest text-white"
                          : "border border-[#dce4da] bg-offwhite text-charcoal"
                      }`}
                    >
                      {!isUser ? (
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <Badge tone="lime">DEMO</Badge>
                          {msg.matchedTopic ? (
                            <span className="text-[11px] font-medium text-[#526158]">
                              Topic: {msg.matchedTopic}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>

                    {isUser ? (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald/15 text-forest">
                        <User className="h-4 w-4" aria-hidden="true" />
                      </div>
                    ) : null}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {isTyping ? (
              <div
                aria-label="Assistant is typing"
                className="flex items-center gap-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-forest text-lime">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#dce4da] bg-offwhite px-4 py-3 text-xs text-[#526158]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald [animation-delay:300ms]" />
                  <span className="ml-1">Checking built-in knowledge...</span>
                </div>
              </div>
            ) : null}

            {errorInfo ? (
              <ErrorState
                title="Reply failed"
                message={errorInfo.message}
                retryLabel="Retry"
                onRetry={() =>
                  void sendMessage(errorInfo.failedQuestion, {
                    skipAddingUserMsg: true,
                    forceSuccess: true,
                  })
                }
              />
            ) : null}

            <div ref={threadEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(draft);
            }}
            className="border-t border-[#dce4da] bg-white p-4"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Ask a farming question
            </label>
            <textarea
              id="assistant-input"
              rows={2}
              maxLength={MAX_CHARS}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              placeholder="Ask a question... (Enter to send, Shift+Enter for new line)"
              className="w-full resize-none rounded-xl border border-[#dce4da] bg-offwhite/60 px-3.5 py-2.5 text-sm text-charcoal focus:border-emerald focus:bg-white"
            />
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <span
                className={`text-xs ${
                  draft.length >= MAX_CHARS
                    ? "font-semibold text-red-700"
                    : "text-[#526158]"
                }`}
              >
                {draft.length}/{MAX_CHARS} characters
              </span>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={isTyping || draft.trim().length === 0}
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Send
              </Button>
            </div>
          </form>
        </GlassCard>
      </div>
    </Container>
  );
}
