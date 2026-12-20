import { useEffect, useRef, useState } from "react";
import {
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

const VISITOR_ID_KEY = "isw-ai-chat-visitor";
const VISITOR_ID_PATTERN = /^[a-zA-Z0-9-]{16,80}$/;
const MAX_USER_MESSAGE_LENGTH = 500;

function getVisitorId() {
  const existingId = window.localStorage.getItem(VISITOR_ID_KEY);
  if (existingId && VISITOR_ID_PATTERN.test(existingId)) return existingId;

  const visitorId =
    window.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
  window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
  return visitorId;
}

function FallbackLinks() {
  return (
    <p className="mt-3 text-xs leading-5 text-gray-600 montserrat-font">
      Helpful links:{" "}
      <Link className="font-semibold text-[#6A1FCC] underline" to="/faq">
        FAQ
      </Link>{" "}
      or{" "}
      <Link className="font-semibold text-[#6A1FCC] underline" to="/connect">
        Contact us
      </Link>
      .
    </p>
  );
}

function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [questionsRemaining, setQuestionsRemaining] = useState(null);
  const [limitMessage, setLimitMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "greeting",
      includeInHistory: false,
      role: "assistant",
      text: "Hi! I’m the iServiceWeb assistant. I can help with our services, plans, and policies. Please don’t share sensitive information.",
    },
  ]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isSending]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const appendNotice = (userText, notice) => {
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `user-${Date.now()}`,
        includeInHistory: false,
        role: "user",
        text: userText,
      },
      {
        id: `notice-${Date.now()}`,
        includeInHistory: false,
        role: "assistant",
        text: notice,
      },
    ]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || isSending || limitMessage) return;

    let visitorId;
    try {
      visitorId = getVisitorId();
    } catch (error) {
      console.error("Could not access chat visitor storage:", error?.name);
      appendNotice(
        question,
        "This chat needs browser storage to enforce its question limit. Please enable browser storage or use the FAQ/Contact links below.",
      );
      setDraft("");
      return;
    }

    const history = messages
      .filter((message) => message.includeInHistory)
      .map((message) => ({
        role: message.role === "assistant" ? "model" : "user",
        text: message.text,
      }));
    const requestMessages = [
      ...history,
      { role: "user", text: question },
    ].slice(-5);

    setDraft("");
    setIsSending(true);

    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestMessages, visitorId }),
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The assistant returned an invalid response.");
      }

      if (!response.ok) {
        appendNotice(question, result.message || "The assistant is unavailable right now.");
        if (Number.isInteger(result.questionsRemaining)) {
          setQuestionsRemaining(result.questionsRemaining);
        }
        if (
          result.code === "visitor-limit" ||
          result.code === "daily-limit"
        ) {
          setLimitMessage(result.message || "The assistant has reached its limit for today.");
          setQuestionsRemaining(0);
        }
        return;
      }

      if (
        typeof result.answer !== "string" ||
        !Number.isInteger(result.questionsRemaining)
      ) {
        throw new Error("The assistant returned an invalid response.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: `user-${Date.now()}`,
          includeInHistory: true,
          role: "user",
          text: question,
        },
        {
          id: `assistant-${Date.now()}`,
          includeInHistory: true,
          role: "assistant",
          text: result.answer,
        },
      ]);
      setQuestionsRemaining(result.questionsRemaining);
      if (result.questionsRemaining === 0) {
        setLimitMessage("You’ve used your 3 questions for today.");
      }
    } catch (error) {
      console.error("Chatbot request failed:", error?.name || "unknown error");
      appendNotice(
        question,
        "I couldn’t connect to the assistant right now. Please try the FAQ or Contact page.",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-controls="isw-ai-chat-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close iServiceWeb assistant" : "Chat with iServiceWeb"}
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-5 right-5 z-[55] inline-flex h-14 items-center gap-2 rounded-full bg-[#8A1DFF] px-5 text-sm font-semibold text-white shadow-xl transition hover:bg-[#6A1FCC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 montserrat-font"
      >
        {isOpen ? (
          <XMarkIcon className="h-5 w-5" aria-hidden="true" />
        ) : (
          <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
        )}
        <span>{isOpen ? "Close" : "Ask iServiceWeb"}</span>
      </button>

      {isOpen && (
        <section
          id="isw-ai-chat-panel"
          role="dialog"
          aria-label="iServiceWeb AI assistant"
          className="fixed bottom-24 right-4 z-[55] flex h-[min(34rem,calc(100vh-7.5rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#E7D7FF] bg-white shadow-2xl sm:bottom-24 sm:right-5"
        >
          <header className="flex items-center justify-between bg-[#F4EEFF] px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-gray-900 montserrat-font">
                iServiceWeb Assistant
              </h2>
              <p className="text-xs text-gray-600 montserrat-font">
                Company information only
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-2 text-gray-600 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
            >
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-6 montserrat-font ${
                    message.role === "user"
                      ? "rounded-br-md bg-[#8A1DFF] text-white"
                      : "rounded-bl-md bg-[#F4EEFF] text-gray-800"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
            {isSending && (
              <p
                className="text-sm text-gray-500 montserrat-font"
                role="status"
              >
                iServiceWeb is thinking…
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          {limitMessage ? (
            <div className="border-t border-gray-100 px-4 py-3">
              <p className="text-sm font-medium text-gray-700 montserrat-font">
                {limitMessage}
              </p>
              <FallbackLinks />
            </div>
          ) : (
            <div className="border-t border-gray-100 px-4 py-3">
              {questionsRemaining !== null && (
                <p className="mb-2 text-xs text-gray-500 montserrat-font">
                  {questionsRemaining} question
                  {questionsRemaining === 1 ? "" : "s"} left today
                </p>
              )}
              <form className="flex items-center gap-2" onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="isw-ai-chat-input">
                  Ask iServiceWeb a question
                </label>
                <input
                  ref={inputRef}
                  id="isw-ai-chat-input"
                  type="text"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={MAX_USER_MESSAGE_LENGTH}
                  placeholder="Ask about our services or plans"
                  disabled={isSending}
                  className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#8A1DFF] focus:ring-2 focus:ring-[#8A1DFF]/20 disabled:bg-gray-50 montserrat-font"
                />
                <button
                  type="submit"
                  disabled={isSending || !draft.trim()}
                  aria-label="Send question"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8A1DFF] text-white transition hover:bg-[#6A1FCC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <PaperAirplaneIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              <FallbackLinks />
            </div>
          )}
        </section>
      )}
    </>
  );
}

export default AIChatbot;
