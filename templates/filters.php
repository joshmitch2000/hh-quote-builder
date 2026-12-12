<?php
/**
 * [hh_quote_builder part="filters"]: style tabs. State: src/store.js.
 * Give the Shortcode widget the CSS class hhqb-step-packages (step 1 only).
 */

if (! defined('ABSPATH')) exit;
?>
<div x-data id="filters">
  <fieldset class="filter" data-filter="style">
    <legend class="filter-title">Select your style</legend>
    <div class="filter-tabs filter-tabs--style">
      <template x-for="s in $store.quote.styles" :key="s.slug">
        <label class="filter-tab">
          <input type="radio" name="style-filter" class="filter-tab__input" :value="s.slug"
            :checked="$store.quote.style === s.slug" @change="$store.quote.selectStyle(s.slug)">
          <span x-text="s.label"></span>
        </label>
      </template>
    </div>
  </fieldset>
</div>
