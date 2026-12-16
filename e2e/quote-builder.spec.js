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
    await expect(page.locator(".filter-tab__input").first()).toBeChecked();
    await expect(page.locator(".package-card").first()).toBeVisible();
    await expect(page.locator(".hhqb-step-details")).toBeHidden();
  });

  test("switching style swaps the cards", async ({ page }) => {
    const styles = page.locator(".filter-tab");
    await styles.nth(1).click();
    await expect(styles.nth(1).locator("input")).toBeChecked();
    const expected = await page.evaluate(() => Alpine.store("quote").visiblePackages.map((p) => p.label));
    await expect(page.locator(".package-card__title")).toHaveText(expected);
  });

  test("package with add-ons → add-ons → details fills the hidden fields", async ({ page }) => {
    const target = await page.evaluate(() => {
      const q = Alpine.store("quote");
      const p = q.packages.find((p) => p.addons.some((a) => a.max > 1));
      return { style: p.style, label: p.label, coverage: p.coverageLabel };
    });
    await page.locator(".filter-tab", { hasText: await page.evaluate((s) => Alpine.store("quote").styles.find((x) => x.slug === s).label, target.style) }).click();
    await page.locator(".package-card", { has: page.locator(".package-card__title", { hasText: new RegExp(`^${target.label}$`) }) }).locator(".package-card__select").click();

    await expect(page.locator(".hhqb-addons-step")).toBeVisible();
    const qtyRow = page.locator(".addon-row--quantity").first();
    await qtyRow.locator("input[type=checkbox]").check();
    await qtyRow.locator("select").selectOption("2");
    const total = await page.evaluate(() => Alpine.store("quote").total);
    await expect(page.locator(".total-box .amount")).toContainText("$" + total.toLocaleString("en-AU"));

    await page.getByRole("button", { name: "Finalise your details" }).click();
    await expect(page.locator(".hhqb-step-details")).toBeVisible();
    await expect(hidden(page, "package_name")).toHaveValue(target.label);
    await expect(hidden(page, "selected_coverage")).toHaveValue(target.coverage);
    await expect(hidden(page, "estimated_total")).toHaveValue(total.toLocaleString("en-AU"));
    await expect(hidden(page, "selected_addons_summary")).toHaveValue(/^2x /);

    await page.getByRole("button", { name: "Go back" }).click();
    await expect(page.locator(".hhqb-addons-step")).toBeVisible();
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
    await page.locator(".package-card", { has: page.locator(".package-card__title", { hasText: new RegExp(`^${label}$`) }) }).locator(".package-card__select").click();
    await expect(page.locator("#selection-summary")).toBeVisible();
    await expect(hidden(page, "selected_addons_summary")).toHaveValue("None selected");
  });
});
