import { Link } from "react-router-dom";
import { INTERNAL_ROUTES } from "./linkify";

const PATH_PATTERN = /(^|[\s(])((?:\/[a-z0-9-]+)+(?:\?[a-z0-9=&_-]+)?)/gi;
const PRICE_PATTERN =
  /\$\s?\d[\d,]*(?:\.\d{2})?(?:\s*(?:\/|per\s+)(?:month|mo|year|yr)[a-z]*)?/gi;
const PLAN_HEADING_PATTERN =
  /^(?:#{1,4}\s*)?(?:\*\*)?([A-Za-z][A-Za-z0-9 &/'-]{1,39}?)(?:\*\*)?\s*[:\-–—]\s*(?:\*\*)?(\$[\d,]+(?:\.\d{2})?(?:\s*(?:\/|per\s+)(?:month|mo|year|yr)[a-z]*)?(?:\s*(?:or|\/|,|and|&)\s*\$[\d,]+(?:\.\d{2})?(?:\s*(?:\/|per\s+)(?:month|mo|year|yr)[a-z]*)?)?)(?:\*\*)?\s*$/;
const BULLET_PATTERN = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/;
const PLAN_NAME_PATTERN = /(maintenance|plan|package)$/i;

// Turns internal route paths into React Router links.
function renderLinks(text, keyPrefix) {
  if (typeof text !== "string" || !text) return text;

  const nodes = [];
  let lastIndex = 0;
  let match;
  PATH_PATTERN.lastIndex = 0;

  while ((match = PATH_PATTERN.exec(text)) !== null) {
    const [fullMatch, prefix, pathWithQuery] = match;
    const trailing = pathWithQuery.match(/[.,;:!?]+$/)?.[0] || "";
    const cleaned = pathWithQuery.slice(
      0,
      pathWithQuery.length - trailing.length,
    );
    const [routePath, query = ""] = cleaned.split("?");
    const label = INTERNAL_ROUTES[routePath];
    if (!label) continue;

    const start = match.index + prefix.length;
    if (start > lastIndex) nodes.push(text.slice(lastIndex, start));

    const to = query ? `${routePath}?${query}` : routePath;
    nodes.push(
      <Link
        key={`${keyPrefix}-l-${start}-${to}`}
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

// Wraps price tokens in the same gradient pill used on the Service Scope page.
function renderPrices(text, keyPrefix) {
  if (typeof text !== "string" || !text) return text;

  const nodes = [];
  let lastIndex = 0;
  let match;
  PRICE_PATTERN.lastIndex = 0;

  while ((match = PRICE_PATTERN.exec(text)) !== null) {
    const price = match[0].trim();
    const start = match.index;
    if (start > lastIndex) nodes.push(text.slice(lastIndex, start));
    nodes.push(
      <span
        key={`${keyPrefix}-price-${start}`}
        className="inline-flex items-center whitespace-nowrap rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-gradient-to-r from-[#E2F8FC] to-[#F2E9FF] px-2.5 py-0.5 text-sm font-semibold text-[#5A00CC] dark:text-[#c9a6ff]"
      >
        {price}
      </span>,
    );
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes.length > 0 ? nodes : text;
}

// Handles **bold** segments and links inside a single line.
function renderInline(text, keyPrefix) {
  if (typeof text !== "string") return text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter((part) => part !== "");
  return parts.map((part, index) => {
    const key = `${keyPrefix}-i-${index}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-gray-900 dark:text-[#f4f4f6]">
          {renderPrices(renderLinks(part.slice(2, -2), key), key)}
        </strong>
      );
    }
    return <span key={key}>{renderPrices(renderLinks(part, key), key)}</span>;
  });
}

function PlanCard({ plan, index }) {
  const content = [];
  let bullets = [];

  const flushBullets = () => {
    if (bullets.length === 0) return;
    content.push(
      <ul
        key={`ul-${content.length}`}
        className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-700 dark:text-[#d4d4de]"
      >
        {bullets.map((item, itemIndex) => (
          <li key={itemIndex}>{renderInline(item, `pl-${index}-${itemIndex}`)}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  plan.items.forEach((item, itemIndex) => {
    if (item.type === "bullet") {
      bullets.push(item.text);
      return;
    }
    flushBullets();
    content.push(
      <p
        key={`text-${itemIndex}`}
        className="mt-1.5 text-sm leading-6 text-gray-700 dark:text-[#d4d4de]"
      >
        {renderInline(item.text, `pt-${index}-${itemIndex}`)}
      </p>,
    );
  });
  flushBullets();

  return (
    <div
      className="my-3 rounded-xl border border-[#E7D7FF] dark:border-[#4c3570] bg-white/70 dark:bg-[#18181f] px-4 py-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-gray-900 dark:text-[#f4f4f6]">
          {plan.name}
        </h3>
        <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-gradient-to-r from-[#E2F8FC] to-[#F2E9FF] px-3 py-1 text-sm font-semibold text-[#5A00CC] dark:text-[#c9a6ff]">
          {plan.price}
        </span>
      </div>
      {content}
    </div>
  );
}

// Renders an AI answer. When the answer lists maintenance plans (a heading with
// a price, followed by bullets), each plan becomes a card with a price pill,
// matching the Service Scope page styling.
export function formatAIAnswer(text) {
  if (typeof text !== "string" || !text.trim()) return text;

  const lines = text.split("\n");
  const blocks = [];
  let currentPlan = null;

  const flushPlan = () => {
    if (currentPlan) {
      blocks.push(currentPlan);
      currentPlan = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (currentPlan) currentPlan.items.push({ type: "gap" });
      continue;
    }

    const bullet = rawLine.match(BULLET_PATTERN);
    const heading = bullet ? null : line.replace(/\*\*/g, "").match(PLAN_HEADING_PATTERN);
    const isPlanHeading =
      heading && (PLAN_NAME_PATTERN.test(heading[1].trim()) || Boolean(currentPlan));

    if (isPlanHeading) {
      flushPlan();
      currentPlan = {
        type: "plan",
        name: heading[1].trim(),
        price: heading[2].trim(),
        items: [],
      };
      continue;
    }

    if (currentPlan) {
      if (bullet) {
        currentPlan.items.push({ type: "bullet", text: bullet[1] });
        continue;
      }
      // A non-bullet line directly after the heading is a short summary; once
      // content exists, any unindented line closes the plan block.
      const hasContent = currentPlan.items.some((item) => item.type !== "gap");
      if (hasContent) {
        flushPlan();
        blocks.push({ type: "paragraph", text: rawLine, heading: false });
      } else {
        currentPlan.items.push({ type: "text", text: rawLine });
      }
      continue;
    }

    blocks.push({ type: "paragraph", text: rawLine, heading: false });
  }
  flushPlan();

  return blocks.map((block, blockIndex) => {
    if (block.type === "plan") {
      return <PlanCard key={`plan-${blockIndex}`} plan={block} index={blockIndex} />;
    }

    return (
      <p key={`para-${blockIndex}`} className="whitespace-pre-wrap text-sm leading-6">
        {renderInline(block.text, `para-${blockIndex}`)}
      </p>
    );
  });
}
