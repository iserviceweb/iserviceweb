export default async function run(page) {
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

  // Dismiss cookie banner so it doesn't cover the chat.
  const decline = page.getByRole("button", { name: "Decline" }).first();
  if (await decline.count()) {
    await decline.click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(300);
  }

  await page.fill("#isw-ai-chat-input", "Where do I get a quote?");
  await page.keyboard.press("Enter");

  await page.waitForFunction(
    () => document.body.innerText.includes("request an estimate at"),
    { timeout: 15000 },
  );
  await page.waitForTimeout(400);

  const box = await page.locator('[role="log"]').boundingBox();
  await page.screenshot({
    path: "/tmp/isw-ai-links2.png",
    clip: box
      ? {
          x: Math.max(0, box.x - 20),
          y: Math.max(0, box.y - 20),
          width: Math.min(1200, box.width + 40),
          height: Math.min(700, box.height + 40),
        }
      : undefined,
  });

  const result = await page.evaluate(() => {
    const log = document.querySelector('[role="log"]');
    return [...log.querySelectorAll("a")].map((a) => ({
      text: a.textContent.trim(),
      href: a.getAttribute("href"),
      color: getComputedStyle(a).color,
      underline: getComputedStyle(a).textDecorationLine,
    }));
  });
  return result;
}
