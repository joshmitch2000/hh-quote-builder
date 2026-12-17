<?php
/**
 * [hh_quote_builder part="steps"]: package cards, add-ons, selection summary.
 * State and logic: src/store.js ($store.quote).
 *
 * Step 3's form is the Elementor Form widget after this one; it carries the
 * CSS class hhqb-step-details so src/steps.js shows it only on that step.
 */

if (! defined('ABSPATH')) exit;
?>
<style>
  [x-cloak]{display:none!important}
  /* Hide later steps until the script takes over (not in the editor). */
  body:not(.hhqb-ready):not(.elementor-editor-active) :is(.hhqb-step-addons,.hhqb-step-details):not(.hhqb-step-packages){display:none!important}
</style>
<div x-data id="hhqb">

  <!-- Step 1: packages -->
  <div id="cards-container" class="cards--entering" x-show="$store.quote.shows('packages')">
    <div id="cards">
      <template x-for="pkg in $store.quote.visiblePackages" :key="pkg.id">
        <div class="package-card">
          <h3 class="package-card__title" x-text="pkg.label"></h3>
          <p class="package-card__coverage" x-text="pkg.coverageLabel"></p>
          <p class="package-card__price">$<span x-text="$store.quote.formatNumber(pkg.price)" class="price-amount"></span> <span class="price-suffix">+ GST</span></p>
          <p class="package-card__description" x-text="pkg.description"></p>
          <button type="button" class="package-card__select" @click="$store.quote.selectPackage(pkg)">Select this package</button>
          <div class="package-card__divider" aria-hidden="true"></div>
          <ul class="package-card__features">
            <template x-for="feature in pkg.features" :key="feature"><li x-text="feature"></li></template>
          </ul>
        </div>
      </template>
    </div>
  </div>

  <!-- Step 2: add-ons -->
  <div class="hhqb-addons-step" x-cloak x-show="$store.quote.shows('addons')">
    <div id="addons">
      <p class="addons-selected-package" x-text="$store.quote.selectedPackage?.label"></p>
      <h3>Select optional add-ons</h3>
      <template x-for="addon in $store.quote.selectedPackage?.addons ?? []" :key="addon.id">
        <div class="addon-row" :class="{ 'addon-row--quantity': addon.max > 1 }">
          <label>
            <input type="checkbox" x-model="$store.quote.addonState[addon.id].checked">
            <span x-text="`${addon.label} (${$store.quote.money(addon.price)} + GST${addon.unit ? ' ' + addon.unit : ''})`"></span>
          </label>
          <div class="addon-row__qty" x-show="addon.max > 1 && $store.quote.addonState[addon.id].checked">
            <label :for="`hhqb-qty-${addon.id}`">How many musicians would you like to add?</label>
            <select :id="`hhqb-qty-${addon.id}`" x-model.number="$store.quote.addonState[addon.id].qty">
              <template x-for="n in addon.max" :key="n"><option :value="n" x-text="n"></option></template>
            </select>
          </div>
        </div>
      </template>
      <div class="total-box" aria-live="polite">
        <div>Estimated total:</div>
        <div class="amount"><span x-text="$store.quote.money($store.quote.total)"></span> <span>+ GST</span></div>
      </div>
    </div>
    <div class="e-form__buttons">
      <div class="e-form__buttons__wrapper">
        <button type="button" class="elementor-button elementor-size-sm e-form__buttons__wrapper__button e-form__buttons__wrapper__button-previous" @click="$store.quote.back()">Go back</button>
      </div>
      <div class="e-form__buttons__wrapper">
        <button type="button" class="elementor-button elementor-size-sm e-form__buttons__wrapper__button e-form__buttons__wrapper__button-next" @click="$store.quote.goTo('details')">Finalise your details</button>
      </div>
    </div>
  </div>

  <!-- Step 3: summary (the Elementor form follows this widget) -->
  <div id="selection-summary-container" x-cloak x-show="$store.quote.shows('details')">
    <div id="selection-summary">
      <div class="selection-summary__left">
        <h3>Selection summary</h3>
        <ul class="summary-list">
          <li><span x-text="`${$store.quote.selectedPackage?.coverageLabel ?? ''} + ${$store.quote.styleLabel}`"></span></li>
          <li><span x-text="$store.quote.selectedPackage?.label" class="package-label"></span></li>
        </ul>
        <template x-if="$store.quote.addonLines.length">
          <div class="selection-summary__addons">
            <p class="summary-subtitle">Optional Add-ons</p>
            <ul class="summary-list">
              <template x-for="line in $store.quote.addonLines" :key="line"><li><span x-text="line"></span></li></template>
            </ul>
          </div>
        </template>
      </div>
      <div class="selection-summary__total" aria-live="polite">
        <div>Approximate total</div>
        <div class="amount"><span x-text="$store.quote.money($store.quote.total)"></span> <span>+ GST</span></div>
      </div>
    </div>
  </div>

</div>
