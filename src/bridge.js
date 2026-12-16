/**
 * Copies the quote into the Elementor form's Hidden fields, which is what
 * gets emailed and saved. Elementor has no way to bind Alpine to its fields,
 * so this sets their values directly whenever the quote changes.
 *
 * The form must keep Hidden fields with these IDs (Elementor → Form → field
 * → Advanced → ID). A missing one is logged to the console.
 */
export function initBridge() {
  document.addEventListener("alpine:init", () => {
    const q = Alpine.store("quote");
    const FIELDS = {
      selected_coverage: () => q.selectedPackage?.coverageLabel ?? "",
      selected_style: () => q.styleLabel,
      package_name: () => q.selectedPackage?.label ?? "",
      base_price: () => (q.selectedPackage ? q.formatNumber(q.selectedPackage.price) : ""),
      estimated_total: () => (q.selectedPackage ? q.formatNumber(q.total) : ""),
      // No HTML: Elementor strips tags from hidden fields.
      selected_addons_summary: () => q.addonLines.join(" • ") || "None selected",
    };
    const input = (id) => document.querySelector(`input[name="form_fields[${id}]"]`);

    Alpine.effect(() => {
      for (const [id, value] of Object.entries(FIELDS)) {
        const el = input(id);
        if (el) el.value = value();
      }
    });

    // In the editor the form renders later via AJAX, hence the delay.
    setTimeout(() => {
      for (const id of Object.keys(FIELDS)) {
        if (!input(id)) console.warn(`[HH Quote Builder] Missing hidden form field "${id}": quotes will arrive without it.`);
      }
    }, 4000);
  });
}
