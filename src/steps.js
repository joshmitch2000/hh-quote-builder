/**
 * Shows Elementor elements for the current step, and scrolls to the top of
 * the builder when the step changes.
 *
 * Add the CSS class hhqb-step-packages / hhqb-step-addons / hhqb-step-details
 * (Elementor → Advanced → CSS Classes) to any widget or container that should
 * only show on those steps. The Form widget's container gets hhqb-step-details.
 */
import { isEditor } from "./env.js";

const STEP_CLASSES = ["packages", "addons", "details"].map((s) => `hhqb-step-${s}`);

export function initSteps() {
  if (isEditor) return; // the editor shows everything

  document.addEventListener("alpine:init", () => {
    let lastStep = null;

    Alpine.effect(() => {
      const step = Alpine.store("quote").step;
      const selector = STEP_CLASSES.map((c) => `.${c}`).join(",");
      for (const el of document.querySelectorAll(selector)) {
        // Inline style, not [hidden]: Elementor's display:flex beats [hidden].
        el.style.display = el.classList.contains(`hhqb-step-${step}`) ? "" : "none";
      }
      // Lifts the pre-load CSS rule in templates/quote-builder.php.
      document.body.classList.add("hhqb-ready");

      if (lastStep !== null && step !== lastStep) {
        // Wait a frame so the new step has its height before measuring.
        requestAnimationFrame(scrollToBuilder);
      }
      lastStep = step;
    });
  });
}

function scrollToBuilder() {
  const el = document.getElementById("hhqb");
  if (!el) return;
  const header = document.querySelector("#header_menu_section > .elementor-container");
  const offset = (header?.getBoundingClientRect().height || 80) + 50;
  const top = Math.max(0, scrollY + el.getBoundingClientRect().top - offset);
  if (Math.abs(scrollY - top) < 10) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
