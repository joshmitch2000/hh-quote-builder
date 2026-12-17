/**
 * Shows Elementor elements for the current step, scrolls to the builder when
 * the step changes, and adds a "Go back" button beside the form's Submit.
 *
 * Add the CSS class hhqb-step-packages / hhqb-step-addons / hhqb-step-details
 * (Elementor → Advanced → CSS Classes) to any widget or container that should
 * only show on those steps. The Form widget gets hhqb-step-details.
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
      // Lifts the pre-load CSS rule in templates/steps.php.
      document.body.classList.add("hhqb-ready");

      if (lastStep !== null && step !== lastStep) {
        // Alpine's x-show inside the builder updates after this effect, so wait
        // for that and a frame before measuring, or the page shrinks mid-scroll.
        Alpine.nextTick(() =>
          requestAnimationFrame(() => scrollToId(step === "packages" ? "filters" : "hhqb"))
        );
      }
      lastStep = step;
    });

    addFormBackButton();
  });
}

/** Same classes as Elementor's own step buttons, so the form's button styles apply. */
function addFormBackButton() {
  const submit = document.querySelector(".hhqb-step-details .elementor-field-type-submit");
  if (!submit) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className =
    "elementor-button elementor-size-sm e-form__buttons__wrapper__button e-form__buttons__wrapper__button-previous";
  btn.textContent = "Go back";
  btn.addEventListener("click", () => Alpine.store("quote").back());
  submit.prepend(btn);
}

// A finger on the screen means the visitor is scrolling: don't take over.
let touching = false;
addEventListener("touchstart", () => (touching = true), { passive: true });
for (const type of ["touchend", "touchcancel"]) {
  addEventListener(type, () => (touching = false), { passive: true });
}

function scrollToId(id) {
  if (touching) return;
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector("#header_menu_section > .elementor-container");
  const offset = (header?.getBoundingClientRect().height || 80) + 50;
  const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - offset);
  if (Math.abs(window.scrollY - top) < 10) return;
  // Touch screens jump: iOS Safari blocks finger scrolling until a smooth
  // scroll finishes. "instant" also overrides the theme's scroll-behavior: smooth.
  const jump =
    matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: jump ? "instant" : "smooth" });
}
