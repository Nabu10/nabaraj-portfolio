const { test, expect } = require("@playwright/test");

test.describe("Portfolio smoke tests", () => {
  test("homepage loads and primary navigation works", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("#about")).toBeAttached();
    await page.locator('a[href="#projects"]').first().click();
    await expect(page.locator("#projects")).toBeVisible();
    await page.locator('a[href="#contact"]').first().click();
    await expect(page.locator("#contact")).toBeVisible();

    const resume = await request.get("/resume.pdf");
    expect(resume.status()).toBe(200);
    expect(resume.headers()["content-type"]).toContain("application/pdf");
  });

  test("chat panel opens and closes", async ({ page }) => {
    await page.goto("/");
    const chat = page.locator("#chat-container");
    await expect(chat).toBeHidden();
    await page.locator("#chat-toggle").click();
    await expect(chat).toBeVisible();
    await page.locator("#chat-close").click();
    await expect(chat).toBeHidden();
  });

  test("Wells Fargo, Visa, and TradingWise tabs work when the case-study module is present", async ({ page }) => {
    await page.goto("/");
    const visaTab = page.locator("#case-tab-visa");
    if (!(await visaTab.count())) test.skip(true, "The case-study section is introduced by PR #28.");
    await expect(page.locator("#case-tab-wells")).toHaveAttribute("aria-selected", "true");

    await visaTab.click();
    await expect(visaTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#case-study-content h3")).toContainText(/Payment-dispute/i);

    const tradingWiseTab = page.locator("#case-tab-tradingwise");
    if (await tradingWiseTab.count()) {
      await tradingWiseTab.click();
      await expect(tradingWiseTab).toHaveAttribute("aria-selected", "true");
      await expect(page.locator("#case-study-content h3")).toContainText(/full-stack product/i);
    }
  });

  test("production stories expand when the module is present", async ({ page }) => {
    await page.goto("/");
    const details = page.locator("#production-stories details").first();
    if (!(await details.count())) test.skip(true, "Production stories are introduced by PR #29.");
    await details.locator("summary").click();
    await expect(details).toHaveAttribute("open", "");
  });

  test("recruiter assistant prompts and navigation load when the module is present", async ({ page }) => {
    await page.goto("/");
    const prompt = page.locator(".recruiter-question").first();
    if (!(await prompt.count())) test.skip(true, "Recruiter assistant enhancements are introduced by PR #30.");
    await expect(prompt).toBeVisible();
    await expect(page.locator(".recruiter-links a[href='#resume']")).toBeVisible();
  });

  test("mobile homepage remains readable", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("#chat-toggle")).toBeVisible();
    const viewportWidth = page.viewportSize().width;
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth).toBeLessThanOrEqual(viewportWidth + 8);
  });
});
