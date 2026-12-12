import { test, expect } from "@playwright/test";

/**
 * Walks the quote builder like a visitor. Catalogue values come from the
 * page's own data, so content edits in WP don't break the suite.
 */
const hidden = (page, id) => page.locator(`input[name="form_fields[${id}]"]`);

test.describe("quote builder", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/wedding-music-packages/");
    await page.waitForFunction(() => window.Alpine?.store("quote"));
  });

  test("first style is selected and its cards show; the form is hidden", async ({ page }) => {
    await expect(page.locator(".hhqb-style").first()).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".hhqb-card").first()).toBeVisible();
    await expect(page.locator(".hhqb-step-details")).toBeHidden();
  });

  test("switching style swaps the cards", async ({ page }) => {
    const styles = page.locator(".hhqb-style");
    await styles.nth(1).click();
    await expect(styles.nth(1)).toHaveAttribute("aria-pressed", "true");
    const expected = await page.evaluate(() => Alpine.store("quote").visiblePackages.map((p) => p.label));
    await expect(page.locator(".hhqb-card__name")).toHaveText(expected);
  });

  test("package with add-ons → add-ons → details fills the hidden fields", async ({ page }) => {
    const target = await page.evaluate(() => {
      const q = Alpine.store("quote");
      const p = q.packages.find((p) => p.addons.some((a) => a.max > 1));
      return { style: p.style, label: p.label, coverage: p.coverageLabel };
    });
    await page.locator(".hhqb-style", { hasText: await page.evaluate((s) => Alpine.store("quote").styles.find((x) => x.slug === s).label, target.style) }).click();
    await page.locator(".hhqb-card", { has: page.locator(".hhqb-card__name", { hasText: new RegExp(`^${target.label}$`) }) }).locator(".hhqb-btn").click();

    await expect(page.locator(".hhqb-addons")).toBeVisible();
    const qtyRow = page.locator(".hhqb-addon", { has: page.locator(".hhqb-addon__qty") }).first();
    await qtyRow.locator("input[type=checkbox]").check();
    await qtyRow.locator("select").selectOption("2");
    const total = await page.evaluate(() => Alpine.store("quote").total);
    await expect(page.locator(".hhqb-total strong")).toHaveText("$" + total.toLocaleString("en-AU"));

    await page.getByRole("button", { name: "Finalise your details" }).click();
    await expect(page.locator(".hhqb-step-details")).toBeVisible();
    await expect(hidden(page, "package_name")).toHaveValue(target.label);
    await expect(hidden(page, "selected_coverage")).toHaveValue(target.coverage);
    await expect(hidden(page, "estimated_total")).toHaveValue(total.toLocaleString("en-AU"));
    await expect(hidden(page, "selected_addons_summary")).toHaveValue(/^2x /);

    await page.getByRole("button", { name: "Change selection" }).click();
    await expect(page.locator(".hhqb-addons")).toBeVisible();
  });

  test("package without add-ons skips straight to details", async ({ page }) => {
    const ok = await page.evaluate(() => {
      const q = Alpine.store("quote");
      const p = q.packages.find((p) => !p.addons.length);
      if (!p) return false;
      q.selectStyle(p.style);
      return true;
    });
    test.skip(!ok, "every package has add-ons");
    const label = await page.evaluate(() => Alpine.store("quote").visiblePackages.find((p) => !p.addons.length).label);
    await page.locator(".hhqb-card", { has: page.locator(".hhqb-card__name", { hasText: new RegExp(`^${label}$`) }) }).locator(".hhqb-btn").click();
    await expect(page.locator(".hhqb-summary")).toBeVisible();
    await expect(hidden(page, "selected_addons_summary")).toHaveValue("None selected");
  });
});
