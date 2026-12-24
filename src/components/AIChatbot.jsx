import { useEffect, useRef, useState } from "react";
import {
  MagnifyingGlassIcon,
  PaperAirplaneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { formatAIAnswer } from "../utils/formatAIAnswer";
import {
  AI_LIMIT_STORAGE_KEY,
  consumeQuestion,
  getRemainingToday,
  getVisitorId,
  refundQuestion,
} from "../utils/aiLimit";

const MAX_USER_MESSAGE_LENGTH = 500;
const LIMIT_MESSAGE =
  "You’ve used your 3 free AI questions for today. You can keep searching our FAQs for free below.";

function FallbackLinks() {
  return (
    <span className="text-xs leading-5 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
      Need a real person?{" "}
      <Link
        className="font-semibold text-[#6A1FCC] dark:text-[#c9a6ff] underline underline-offset-2 hover:text-[#5A00CC] dark:hover:text-[#d9c2ff]"
        to="/connect"
      >
        Contact us
      </Link>{" "}
      or browse the FAQs below.
    </span>
  );
}

function AIChatbot({
  suggestedQuestions = [],
  onSuggestedQuestionClick,
  onSearchFAQ,
  renderFAQAnswer,
}) {
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [questionsRemaining, setQuestionsRemaining] = useState(() =>
    getRemainingToday(),
  );
  const [limitMessage, setLimitMessage] = useState(() =>
    getRemainingToday() === 0 ? LIMIT_MESSAGE : "",
  );
  const [messages, setMessages] = useState([]);
  const logRef = useRef(null);
  const textareaRef = useRef(null);

  const isFAQFallbackMode = Boolean(limitMessage);

  // Keep the count in sync when another tab changes it or the day rolls over.
  useEffect(() => {
    const syncLimit = () => {
      const remaining = getRemainingToday();
      setQuestionsRemaining(remaining);
      setLimitMessage(remaining === 0 ? LIMIT_MESSAGE : "");
    };
    const handleStorage = (event) => {
      if (event.key === AI_LIMIT_STORAGE_KEY) syncLimit();
    };
    window.addEventListener("storage", handleStorage);
    const intervalId = window.setInterval(syncLimit, 60 * 1000);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!logRef.current || messages.length === 0) return;
    logRef.current.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending]);

  const resizeTextarea = (element) => {
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 160)}px`;
  };

  const resetTextarea = () => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
  };

  const appendFAQResult = (question, { prefixNotice } = {}) => {
    const matches = onSearchFAQ ? onSearchFAQ(question) : [];
    const now = Date.now();
    const additions = [
      {
        id: `user-faq-${now}`,
        includeInHistory: false,
        role: "user",
        source: "faq",
        text: question,
      },
    ];

    if (prefixNotice) {
      additions.push({
        id: `notice-${now}`,
        includeInHistory: false,
        role: "assistant",
        source: "notice",
        text: prefixNotice,
      });
    }

    if (matches.length > 0) {
      additions.push({
        id: `faq-${now}`,
        includeInHistory: false,
        role: "assistant",
        source: "faq",
        faqQuestion: matches[0].question,
        faqAnswer: matches[0].answer,
      });
    } else if (!prefixNotice) {
      additions.push({
        id: `faq-empty-${now}`,
        includeInHistory: false,
        role: "assistant",
        source: "notice",
        text: "I couldn’t find a close match in the published FAQs. Try keywords like pricing, maintenance, domain, subscription, or refund—or reach out on our Contact page.",
      });
    }

    setMessages((currentMessages) => [...currentMessages, ...additions]);
  };

  const handleAskQuestion = async (rawQuestion) => {
    const question = rawQuestion.trim();
    if (!question || isSending) return;

    if (isFAQFallbackMode) {
      setDraft("");
      resetTextarea();
      appendFAQResult(question);
      return;
    }

    // Browser-side daily limit: 3 AI questions per device per Pacific day.
    const remainingAfterThis = consumeQuestion();
    if (remainingAfterThis === null) {
      setDraft("");
      resetTextarea();
      setQuestionsRemaining(0);
      setLimitMessage(LIMIT_MESSAGE);
      appendFAQResult(question);
      return;
    }
    setQuestionsRemaining(remainingAfterThis);

    let visitorId;
    try {
      visitorId = getVisitorId();
    } catch (error) {
      console.error("Could not access chat visitor storage:", error?.name);
      refundQuestion();
      setQuestionsRemaining(getRemainingToday());
      appendFAQResult(question, {
        prefixNotice:
          "Browser storage is unavailable for the AI limit tracker, so here’s the closest match from our FAQs instead.",
      });
      setDraft("");
      resetTextarea();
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

    const now = Date.now();
    setDraft("");
    resetTextarea();
    setIsSending(true);
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `user-pending-${now}`,
        includeInHistory: false,
        isPending: true,
        role: "user",
        source: "ai",
        text: question,
      },
    ]);

    const replacePendingUser = (updater) => {
      setMessages((currentMessages) => {
        const withoutPending = currentMessages.filter(
          (message) => message.id !== `user-pending-${now}`,
        );
        return updater(withoutPending);
      });
    };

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
        const noticeText =
          result.message || "The assistant is unavailable right now.";
        const hitLimit =
          result.code === "visitor-limit" || result.code === "daily-limit";

        if (hitLimit) {
          // The server has used up this visitor's (or the site's) daily
          // allowance. Keep the question counted locally so the badge and
          // FAQ fallback stay in sync with the server.
          setQuestionsRemaining(0);
          setLimitMessage(
            result.message || "The assistant has reached its limit for today.",
          );
        } else {
          // No answer was produced (e.g. provider outage), so the question
          // should not count against the device.
          refundQuestion();
          setQuestionsRemaining(getRemainingToday());
        }

        const faqFallbackMatches =
          hitLimit && onSearchFAQ ? onSearchFAQ(question) : [];

        replacePendingUser((currentMessages) => [
          ...currentMessages,
          {
            id: `user-${now}`,
            includeInHistory: false,
            role: "user",
            source: "ai",
            text: question,
          },
          {
            id: `notice-${now}`,
            includeInHistory: false,
            role: "assistant",
            source: "notice",
            text:
              faqFallbackMatches.length > 0
                ? `${noticeText} Here’s the closest match from our published FAQs:`
                : noticeText,
          },
          ...(faqFallbackMatches.length > 0
            ? [
                {
                  id: `faq-fallback-${now}`,
                  includeInHistory: false,
                  role: "assistant",
                  source: "faq",
                  faqQuestion: faqFallbackMatches[0].question,
                  faqAnswer: faqFallbackMatches[0].answer,
                },
              ]
            : []),
        ]);
        return;
      }

      if (typeof result.answer !== "string") {
        throw new Error("The assistant returned an invalid response.");
      }

      replacePendingUser((currentMessages) => [
        ...currentMessages,
        {
          id: `user-${now}`,
          includeInHistory: true,
          role: "user",
          source: "ai",
          text: question,
        },
        {
          id: `assistant-${now}`,
          includeInHistory: true,
          role: "assistant",
          source: "ai",
          text: result.answer,
        },
      ]);
      if (remainingAfterThis === 0) {
        setLimitMessage(LIMIT_MESSAGE);
      } else {
        setQuestionsRemaining(remainingAfterThis);
      }
    } catch (error) {
      console.error("Chatbot request failed:", error?.name || "unknown error");
      // No answer was produced, so the question does not count against the day.
      refundQuestion();
      setQuestionsRemaining(getRemainingToday());
      replacePendingUser((currentMessages) => [
        ...currentMessages,
        {
          id: `user-${now}`,
          includeInHistory: false,
          role: "user",
          source: "ai",
          text: question,
        },
        {
          id: `notice-${now}`,
          includeInHistory: false,
          role: "assistant",
          source: "notice",
          text: "I couldn’t connect to the AI assistant right now. Try clicking a suggested FAQ below or use our Contact page.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleAskQuestion(draft);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleAskQuestion(draft);
    }
  };

  const handleSuggestedClick = (question) => {
    if (isSending) return;
    appendFAQResult(question);
    // Let the parent swap this pick for a fresh one right after it is used.
    onSuggestedQuestionClick?.(question);
  };

  return (
    <section
      aria-label="iServiceWeb AI and FAQ assistant"
      className="mx-auto mt-8 max-w-3xl rounded-3xl bg-gradient-to-br from-[#8A1DFF]/35 via-[#C4B5FD]/40 to-[#06B6D4]/30 p-[1.5px] shadow-[0_20px_50px_-30px_rgba(138,29,255,0.4)]"
    >
      <div className="rounded-[calc(1.5rem-1.5px)] bg-white dark:bg-[#18181f] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1.5 sm:items-start sm:gap-x-3 sm:gap-y-1">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#E2F8FC] to-[#F2E9FF] text-[#6A1FCC] dark:text-[#c9a6ff] ring-1 ring-[#8A1DFF]/15 sm:row-span-2 sm:mt-0.5 sm:h-10 sm:w-10 sm:rounded-2xl"
            >
              <SparklesIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-[#f4f4f6] sm:text-2xl">
              Ask our FAQ <span className="faq-ai-gradient">AI</span>
            </h2>
            <p className="col-span-2 text-sm leading-6 text-gray-600 dark:text-[#b0b0c0] montserrat-font sm:col-span-1">
              Get instant answers about our services, plans, and policies.
              Please don’t share sensitive information.
            </p>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold montserrat-font ${
              isFAQFallbackMode
                ? "border-gray-200 dark:border-[#2b2b38] bg-gray-100 dark:bg-[#1d1d26] text-gray-600 dark:text-[#b0b0c0]"
                : "border-[#D9C2FF] dark:border-[#4c3570] bg-[#F8F5FF] dark:bg-[#18181f] text-[#5A00CC] dark:text-[#c9a6ff]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isFAQFallbackMode ? "bg-gray-400" : "bg-[#8A1DFF]"
              }`}
            />
            {isFAQFallbackMode
              ? "FAQ search active"
              : `${questionsRemaining} free AI question${questionsRemaining === 1 ? "" : "s"} left`}
          </span>
        </div>

        {(messages.length > 0 || isSending) && (
          <div
            ref={logRef}
            className="mt-5 max-h-[26rem] space-y-3 overflow-y-auto rounded-2xl border border-gray-100 dark:border-[#2b2b38] bg-[#FBFCFD] dark:bg-[#121216] p-4"
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.map((message) => {
              if (message.role === "user") {
                return (
                  <div key={message.id} className="flex justify-end">
                    <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-[#8A1DFF] px-4 py-2.5 text-sm leading-6 text-white shadow-sm montserrat-font">
                      {message.text}
                    </p>
                  </div>
                );
              }

              if (message.source === "faq") {
                return (
                  <div key={message.id} className="flex justify-start">
                    <article className="max-w-[92%] rounded-2xl rounded-bl-md border border-[#CFEFF6] dark:border-[#2b3a44] bg-[#F4FBFE] dark:bg-[#18181f] px-4 py-3 text-sm leading-6 text-gray-700 dark:text-[#d4d4de] montserrat-font">
                      <span className="mb-1.5 inline-flex items-center rounded-full bg-white dark:bg-[#18181f] px-2 py-0.5 text-[11px] font-semibold text-[#006B8F] ring-1 ring-[#006B8F]/15">
                        From FAQ · Free
                      </span>
                      <h3 className="font-semibold text-gray-900 dark:text-[#f4f4f6]">
                        {message.faqQuestion}
                      </h3>
                      <div className="mt-1.5">
                        {renderFAQAnswer
                          ? renderFAQAnswer(message.faqAnswer)
                          : message.faqAnswer}
                      </div>
                    </article>
                  </div>
                );
              }

              if (message.source === "notice") {
                return (
                  <div key={message.id} className="flex justify-start">
                    <p className="max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-bl-md border border-gray-200 dark:border-[#2b2b38] bg-white dark:bg-[#18181f] px-4 py-2.5 text-sm leading-6 text-gray-700 dark:text-[#d4d4de] montserrat-font">
                      {message.text}
                    </p>
                  </div>
                );
              }

              return (
                <div key={message.id} className="flex justify-start">
                  <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-[#E7D7FF] dark:border-[#4c3570] bg-[#F8F5FF] dark:bg-[#18181f] px-4 py-3 text-sm leading-6 text-gray-800 dark:text-[#e6e6ec] montserrat-font">
                    <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-white dark:bg-[#18181f] px-2 py-0.5 text-[11px] font-semibold text-[#5A00CC] dark:text-[#c9a6ff] ring-1 ring-[#8A1DFF]/15">
                      <SparklesIcon className="h-3 w-3" aria-hidden="true" />
                      AI Answer
                    </span>
                    <div>{formatAIAnswer(message.text)}</div>
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex justify-start">
                <div
                  className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-[#E7D7FF] dark:border-[#4c3570] bg-[#F8F5FF] dark:bg-[#18181f] px-4 py-2.5 text-sm text-gray-600 dark:text-[#b0b0c0] montserrat-font"
                  role="status"
                >
                  <span>Thinking</span>
                  <span className="inline-flex gap-1" aria-hidden="true">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-[#8A1DFF] motion-safe:animate-pulse motion-reduce:animate-none"
                      />
                    ))}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {limitMessage && (
          <div className="mt-4 rounded-2xl border border-[#E7D7FF] dark:border-[#4c3570] bg-[#F8F5FF] dark:bg-[#18181f] px-4 py-3 text-sm text-gray-700 dark:text-[#d4d4de] montserrat-font">
            <p className="font-medium text-gray-900 dark:text-[#f4f4f6]">{limitMessage}</p>
            <p className="mt-1 text-xs text-gray-600 dark:text-[#b0b0c0]">
              You can also{" "}
              <Link
                to="/connect"
                className="font-semibold text-[#6A1FCC] dark:text-[#c9a6ff] underline underline-offset-2 hover:text-[#5A00CC] dark:hover:text-[#d9c2ff]"
              >
                send us a message
              </Link>{" "}
              or browse every answer right below.
            </p>
          </div>
        )}

        <form className="mt-5" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="isw-ai-chat-input">
            {isFAQFallbackMode
              ? "Search published FAQs"
              : "Ask iServiceWeb a question"}
          </label>
          <div className="rounded-2xl border border-gray-200 dark:border-[#2b2b38] bg-[#FBFCFD] dark:bg-[#121216] p-3 transition-all focus-within:border-[#8A1DFF] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(138,29,255,0.10)]">
            <textarea
              ref={textareaRef}
              id="isw-ai-chat-input"
              rows={2}
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                resizeTextarea(event.target);
              }}
              onKeyDown={handleKeyDown}
              maxLength={MAX_USER_MESSAGE_LENGTH}
              disabled={isSending}
              placeholder={
                isFAQFallbackMode
                  ? "Search our FAQs for free (e.g. pricing, refunds, domains)…"
                  : "Ask about maintenance plans, custom projects, timelines, or policies…"
              }
              className="w-full resize-none bg-transparent px-1 py-1 text-sm leading-6 text-gray-900 dark:text-[#f4f4f6] outline-none placeholder:text-gray-400 dark:placeholder:text-[#8a8a9c] disabled:opacity-60 sm:text-[15px] montserrat-font"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 dark:border-[#2b2b38] pt-2.5">
              <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-[#b0b0c0] montserrat-font">
                <span>
                  {isFAQFallbackMode
                    ? "Unlimited FAQ search · Enter to search"
                    : "Enter to send · Shift+Enter for new line"}
                </span>
                {draft.length > 350 && (
                  <span className="tabular-nums text-gray-400 dark:text-[#8a8a9c]">
                    {draft.length}/{MAX_USER_MESSAGE_LENGTH}
                  </span>
                )}
              </div>
              <button
                type="submit"
                disabled={isSending || !draft.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8A1DFF] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6A1FCC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 montserrat-font"
              >
                {isFAQFallbackMode ? (
                  <>
                    <MagnifyingGlassIcon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>Search FAQs</span>
                  </>
                ) : (
                  <>
                    <span>Ask AI</span>
                    <PaperAirplaneIcon className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {suggestedQuestions.length > 0 && (
          <div className="mt-5">
            <p className="mb-2.5 text-xs font-medium text-gray-500 dark:text-[#b0b0c0] montserrat-font">
              Quick FAQ picks (won’t use your AI questions):
            </p>
            <div className="flex flex-wrap gap-2.5">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={isSending}
                  onClick={() => handleSuggestedClick(question)}
                  className="rounded-2xl border border-[#D9C2FF] dark:border-[#4c3570] bg-white dark:bg-[#18181f] px-4 py-2.5 text-left text-xs leading-5 text-[#5A00CC] dark:text-[#c9a6ff] transition-colors hover:bg-[#F6F0FF] dark:hover:bg-[#241a38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF] disabled:cursor-not-allowed disabled:opacity-50 sm:px-3.5 sm:py-2 montserrat-font"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 border-t border-gray-100 dark:border-[#2b2b38] pt-3">
          <FallbackLinks />
        </div>
      </div>
    </section>
  );
}

export default AIChatbot;
