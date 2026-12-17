<?php
/**
 * [hh_quote_builder part="filters"] — the "Select your style" tabs.
 * [hh_quote_builder part="steps"]   — package cards (step 1), add-ons (step 2)
 *                                     and the selection summary (step 3).
 *
 * Each goes in an Elementor *Shortcode* widget OUTSIDE the Form widget
 * (inside a Form HTML field, Elementor strips the Alpine attributes).
 * Two parts so each can sit in its own Elementor container and width:
 * filters full width, steps in the narrow container with the form.
 * Markup: templates/<part>.php. Styling: each widget's Custom CSS.
 */

if (! defined('ABSPATH')) exit;

add_shortcode('hh_quote_builder', function ($atts) {
  $part = shortcode_atts(['part' => 'steps'], $atts)['part'] === 'filters' ? 'filters' : 'steps';
  ob_start();
  include HHQB_PATH . "templates/{$part}.php";
  return ob_get_clean();
});
