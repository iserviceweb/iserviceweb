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
  await page.waitForTimeout(500);

  await page.evaluate(() => {
    const log = document.querySelector('[role="log"]');
    if (log) log.scrollTop = log.scrollHeight;
  });
  await page.waitForTimeout(300);

  const bubble = page
    .locator('[role="log"] article, [role="log"] div.max-w-\\[92\\%\\]')
    .last();
  const box = await bubble.boundingBox();
  await page.screenshot({
    path: "/tmp/isw-ai-links3.png",
    clip: box
      ? {
          x: Math.max(0, box.x - 16),
          y: Math.max(0, box.y - 16),
          width: Math.min(1200, box.width + 32),
          height: Math.min(900, box.height + 32),
        }
      : undefined,
  });

  return await page.evaluate(() => {
    const log = document.querySelector('[role="log"]');
    const answer =
      log.querySelector("p.whitespace-pre-wrap:not(.bg-\\[\\#8A1DFF\\])") ||
      log.querySelectorAll("p.whitespace-pre-wrap")[1];
    return {
      answerText: answer?.textContent,
      links: [...log.querySelectorAll("a")].map((a) => ({
        text: a.textContent.trim(),
        href: a.getAttribute("href"),
      })),
    };
  });
}
