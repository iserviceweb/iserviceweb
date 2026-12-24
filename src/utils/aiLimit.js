// Per-device daily AI question limit, tracked in the browser.
//
// The count is stored in localStorage under `isw-ai-limit` keyed by the
// Pacific-time calendar day (matching the server's reset boundary), so it
// survives refreshes and is shared across tabs. Clearing site data or using
// another device starts a new count — this is a client-side limit, not a
// security boundary; the Netlify function keeps its own server-side cap.

export const AI_DAILY_LIMIT = 3;
export const AI_LIMIT_STORAGE_KEY = "isw-ai-limit";
const AI_VISITOR_STORAGE_KEY = "isw-ai-chat-visitor";
const VISITOR_ID_PATTERN = /^[a-zA-Z0-9-]{16,80}$/;

export function getPacificDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "2-digit",
    timeZone: "America/Los_Angeles",
    year: "numeric",
  }).formatToParts(date);
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  return `${values.year}-${values.month}-${values.day}`;
}

function readStoredCount() {
  try {
    const raw = window.localStorage.getItem(AI_LIMIT_STORAGE_KEY);
    if (!raw) return { date: null, count: 0 };
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed.date !== "string" ||
      !Number.isInteger(parsed.count) ||
      parsed.count < 0
    ) {
      return { date: null, count: 0 };
    }
    return parsed;
  } catch {
    return { date: null, count: 0 };
  }
}

function writeStoredCount(date, count) {
  try {
    window.localStorage.setItem(
      AI_LIMIT_STORAGE_KEY,
      JSON.stringify({ date, count }),
    );
  } catch {
    // Storage unavailable: the in-memory state still limits this page view.
  }
}

// Returns how many AI questions have been used on this device today.
export function getUsedToday(date = new Date()) {
  const today = getPacificDateKey(date);
  const stored = readStoredCount();
  return stored.date === today ? stored.count : 0;
}

export function getRemainingToday(date = new Date()) {
  return Math.max(0, AI_DAILY_LIMIT - getUsedToday(date));
}

// Records one AI question. Returns the updated remaining count, or null when
// the device has already used its full allowance for the day.
export function consumeQuestion(date = new Date()) {
  const today = getPacificDateKey(date);
  const stored = readStoredCount();
  const used = stored.date === today ? stored.count : 0;
  if (used >= AI_DAILY_LIMIT) return null;

  const nextCount = used + 1;
  writeStoredCount(today, nextCount);
  return Math.max(0, AI_DAILY_LIMIT - nextCount);
}

// Gives one question back (used when the server rejects a request before an
// answer is produced, so it does not count against the device).
export function refundQuestion(date = new Date()) {
  const today = getPacificDateKey(date);
  const stored = readStoredCount();
  if (stored.date !== today || stored.count <= 0) {
    return getRemainingToday(date);
  }
  const nextCount = stored.count - 1;
  writeStoredCount(today, nextCount);
  return Math.max(0, AI_DAILY_LIMIT - nextCount);
}

export function getVisitorId() {
  const existingId = window.localStorage.getItem(AI_VISITOR_STORAGE_KEY);
  if (existingId && VISITOR_ID_PATTERN.test(existingId)) return existingId;

  const visitorId =
    window.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
  window.localStorage.setItem(AI_VISITOR_STORAGE_KEY, visitorId);
  return visitorId;
}
