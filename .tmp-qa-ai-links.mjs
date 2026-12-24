export default async function run(page) {
  // Intercept the chat function and return an answer that references routes.
  await page.route("**/.netlify/functions/chat", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        answer:
          "You can request an estimate at /connect. The full terms are at /terms, the FAQ is at /faq, and you can book at /connect?service=free-consultation. The service scope is at /service-scope.",
        questionsRemaining: 2,
      }),
    }),
  );

  await page.goto("http://localhost:5179/faq", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForSelector("#isw-ai-chat-input", { timeout: 15000 });

  await page.fill("#isw-ai-chat-input", "Where do I get a quote?");
  await page.keyboard.press("Enter");

  // Wait for an AI answer bubble (role log gets the AI answer text).
  await page.waitForFunction(
    () => document.body.innerText.includes("request an estimate at"),
    { timeout: 15000 },
  );

  const result = await page.evaluate(() => {
    const log = document.querySelector('[role="log"]');
    if (!log) return { error: "no log" };
    const links = [...log.querySelectorAll("a")].map((a) => ({
      text: a.textContent.trim(),
      href: a.getAttribute("href"),
    }));
    const raw = log.innerText;
    return {
      links,
      rawContainsPaths: /\/(connect|terms|faq|service-scope)\b/.test(raw),
      text: raw.slice(0, 600),
    };
  });

  await page.screenshot({ path: "/tmp/isw-ai-links.png" });
  return result;
}
