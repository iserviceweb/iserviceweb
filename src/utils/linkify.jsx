import { Link } from "react-router-dom";

// Routes defined in App.jsx, with the labels a visitor would expect to see.
export const INTERNAL_ROUTES = {
  "/": "Home",
  "/services": "Services",
  "/pricing": "Pricing",
  "/about": "About",
  "/faq": "FAQ",
  "/connect": "Contact",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Service",
  "/service-scope": "Service Scope",
  "/case-study": "Case Study",
};

const PATH_PATTERN = /(^|[\s(])((?:\/[a-z0-9-]+)+(?:\?[a-z0-9=&_-]+)?)/gi;
const TRAILING_PUNCTUATION = /[.,;:!?]+$/;

// Turns plain-text answers (e.g. AI replies) into an array of strings and
// <Link> elements so paths like "/connect?service=free-consultation" render
// as real links instead of raw text.
export function linkifyAnswer(text) {
  if (typeof text !== "string" || !text) return text;

  const nodes = [];
  let lastIndex = 0;
  let match;
  PATH_PATTERN.lastIndex = 0;

  while ((match = PATH_PATTERN.exec(text)) !== null) {
    const [fullMatch, prefix, pathWithQuery] = match;
    const trailing = pathWithQuery.match(TRAILING_PUNCTUATION)?.[0] || "";
    const cleaned = pathWithQuery.slice(0, pathWithQuery.length - trailing.length);
    const [routePath, query = ""] = cleaned.split("?");
    const label = INTERNAL_ROUTES[routePath];

    if (!label) continue;

    const start = match.index + prefix.length;
    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    const to = query ? `${routePath}?${query}` : routePath;
    nodes.push(
      <Link
        key={`${start}-${to}`}
        to={to}
        className="font-semibold text-[#5A00CC] dark:text-[#c9a6ff] underline underline-offset-2 hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff]"
      >
        {label}
      </Link>,
    );
    if (trailing) nodes.push(trailing);

    lastIndex = start + fullMatch.length - prefix.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes.length > 0 ? nodes : text;
}
