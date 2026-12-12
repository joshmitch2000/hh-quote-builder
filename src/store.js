/**
 * $store.quote — all quote state and logic.
 *
 * Data comes from window.HHQB_DATA (printed before this bundle by
 * includes/assets.php), so it's ready at alpine:init.
 *
 * Steps: "packages" → "addons" (skipped when a package has none) → "details"
 * (the Elementor form). In the Elementor editor every step shows, so they can
 * all be styled.
 */
import { isEditor } from "./env.js";

const STEPS = ["packages", "addons", "details"];

export function initStore() {
  const data = window.HHQB_DATA || { packages: [], styles: [] };

  document.addEventListener("alpine:init", () => {
    Alpine.store("quote", {
      packages: data.packages,
      styles: data.styles,
      style: data.styles[0]?.slug ?? null,
      step: "packages",
      selectedPackage: null,
      addonState: {},

      shows(step) {
        return isEditor || this.step === step;
      },

      get visiblePackages() {
        return this.packages.filter((p) => p.style === this.style);
      },
      get styleLabel() {
        return this.styles.find((s) => s.slug === this.style)?.label ?? "";
      },
      /** Ticked add-ons with their quantity and line total. */
      get chosenAddons() {
        return (this.selectedPackage?.addons ?? [])
          .filter((a) => this.addonState[a.id]?.checked)
          .map((a) => {
            const qty = a.max > 1 ? Number(this.addonState[a.id].qty) || 1 : 1;
            return { ...a, qty, total: a.price * qty };
          });
      },
      get total() {
        if (!this.selectedPackage) return 0;
        return this.chosenAddons.reduce((t, a) => t + a.total, this.selectedPackage.price);
      },
      /** "2x Add additional musicians + $1,100": shown and emailed. */
      get addonLines() {
        return this.chosenAddons.map(
          (a) => `${a.max > 1 ? `${a.qty}x ` : ""}${a.label} + ${this.money(a.total)}`,
        );
      },
      get summaryLines() {
        const p = this.selectedPackage;
        if (!p) return [];
        return [`${p.coverageLabel} + ${this.styleLabel}`, p.label, ...this.addonLines];
      },

      /** 1100 → "1,100" (no currency sign; for the hidden fields). */
      formatNumber(n) {
        return Number(n || 0).toLocaleString("en-AU", { maximumFractionDigits: 2 });
      },
      money(n) {
        return "$" + this.formatNumber(n);
      },

      selectStyle(slug) {
        this.style = slug;
        this.selectedPackage = null;
      },
      selectPackage(pkg) {
        this.selectedPackage = pkg;
        this.addonState = Object.fromEntries(
          pkg.addons.map((a) => [a.id, { checked: false, qty: 1 }]),
        );
        this.goTo(pkg.addons.length ? "addons" : "details");
      },
      goTo(step) {
        if (STEPS.includes(step)) this.step = step;
      },
      back() {
        const hasAddons = this.selectedPackage?.addons.length > 0;
        this.goTo(this.step === "details" && hasAddons ? "addons" : "packages");
      },
    });

    // Editor preview: show a filled-in example of every step.
    if (isEditor && data.packages.length) {
      const store = Alpine.store("quote");
      const example = data.packages.find((p) => p.addons.length) ?? data.packages[0];
      store.selectedPackage = example;
      store.addonState = Object.fromEntries(
        example.addons.map((a) => [a.id, { checked: false, qty: 1 }]),
      );
    }
  });
}
