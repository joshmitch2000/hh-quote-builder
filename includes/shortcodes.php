<?php
/**
 * [hh_quote_builder] — steps 1 (packages) and 2 (add-ons), plus the
 * selection summary shown above the Elementor form on step 3.
 *
 * Place it in an Elementor *Shortcode* widget OUTSIDE the Form widget.
 * (Inside a Form HTML field, Elementor strips the Alpine attributes.)
 * Markup lives in templates/quote-builder.php.
 */

if (! defined('ABSPATH')) exit;

add_shortcode('hh_quote_builder', function () {
  ob_start();
  include HHQB_PATH . 'templates/quote-builder.php';
  return ob_get_clean();
});
