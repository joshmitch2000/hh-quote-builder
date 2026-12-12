<?php
/**
 * Quote builder markup: rendered by [hh_quote_builder].
 *
 * State and logic: src/store.js ($store.quote). Styling: the Custom CSS of
 * the Elementor Shortcode widget that holds this shortcode.
 *
 * Step 3 ("details") is the Elementor Form widget below this one. Give its
 * container the CSS class `hhqb-step-details` and src/steps.js shows it only
 * on that step. The same works for any element: hhqb-step-packages,
 * hhqb-step-addons, hhqb-step-details (combine for several steps).
 */

if (! defined('ABSPATH')) exit;
?>
<style>
  [x-cloak]{display:none!important}
  /* Hide later steps until the script takes over (not in the editor). */
  body:not(.hhqb-ready):not(.elementor-editor-active) :is(.hhqb-step-addons,.hhqb-step-details):not(.hhqb-step-packages){display:none!important}
</style>
<div class="hhqb" id="hhqb" x-data>

  <!-- Step 1: packages -->
  <section class="hhqb-packages" x-show="$store.quote.shows('packages')">
    <h2 class="hhqb-title">Select your style</h2>
    <div class="hhqb-styles" role="group" aria-label="Style">
      <template x-for="s in $store.quote.styles" :key="s.slug">
        <button type="button" class="hhqb-style"
          :aria-pressed="($store.quote.style === s.slug).toString()"
          @click="$store.quote.selectStyle(s.slug)" x-text="s.label"></button>
      </template>
    </div>

    <div class="hhqb-cards">
      <template x-for="pkg in $store.quote.visiblePackages" :key="pkg.id">
        <article class="hhqb-card">
          <h3 class="hhqb-card__name" x-text="pkg.label"></h3>
          <p class="hhqb-card__coverage" x-text="pkg.coverageLabel"></p>
          <p class="hhqb-card__price">
            <span x-text="$store.quote.money(pkg.price)"></span> <small>+ GST</small>
          </p>
          <p class="hhqb-card__desc" x-text="pkg.description"></p>
          <button type="button" class="hhqb-btn" @click="$store.quote.selectPackage(pkg)">Select this package</button>
          <ul class="hhqb-card__features">
            <template x-for="f in pkg.features" :key="f"><li x-text="f"></li></template>
          </ul>
        </article>
      </template>
    </div>
  </section>

  <!-- Step 2: add-ons -->
  <section class="hhqb-addons" x-cloak x-show="$store.quote.shows('addons')">
    <p class="hhqb-tag" x-text="$store.quote.selectedPackage?.label"></p>
    <h2 class="hhqb-title">Select optional add-ons</h2>
    <div class="hhqb-addon-list">
      <template x-for="a in $store.quote.selectedPackage?.addons ?? []" :key="a.id">
        <div class="hhqb-addon">
          <label class="hhqb-addon__label">
            <input type="checkbox" x-model="$store.quote.addonState[a.id].checked">
            <span x-text="`${a.label} (${$store.quote.money(a.price)} + GST${a.unit ? ' ' + a.unit : ''})`"></span>
          </label>
          <label class="hhqb-addon__qty" x-show="a.max > 1 && $store.quote.addonState[a.id].checked">
            <span>How many?</span>
            <select x-model.number="$store.quote.addonState[a.id].qty">
              <template x-for="n in a.max" :key="n"><option :value="n" x-text="n"></option></template>
            </select>
          </label>
        </div>
      </template>
    </div>
    <p class="hhqb-total" aria-live="polite">
      Estimated total: <strong x-text="$store.quote.money($store.quote.total)"></strong> + GST
    </p>
    <div class="hhqb-actions">
      <button type="button" class="hhqb-btn hhqb-btn--outline" @click="$store.quote.back()">Go back</button>
      <button type="button" class="hhqb-btn" @click="$store.quote.goTo('details')">Finalise your details</button>
    </div>
  </section>

  <!-- Step 3: summary (the Elementor form follows this widget) -->
  <section class="hhqb-summary" x-cloak x-show="$store.quote.shows('details')">
    <div class="hhqb-summary__list">
      <h2 class="hhqb-title">Selection summary</h2>
      <ul>
        <template x-for="line in $store.quote.summaryLines" :key="line"><li x-text="line"></li></template>
      </ul>
      <button type="button" class="hhqb-link" @click="$store.quote.back()">Change selection</button>
    </div>
    <div class="hhqb-summary__total" aria-live="polite">
      <span>Approximate total</span>
      <strong><span x-text="$store.quote.money($store.quote.total)"></span> <small>+ GST</small></strong>
    </div>
  </section>

</div>
