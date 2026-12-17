<?php
/**
 * Scripts. Order matters: the bundle registers its `alpine:init` listener,
 * so it must run before Alpine. That's enforced by making alpinejs depend on
 * hh-quote-bundle (both deferred → run in document order).
 *
 * The quote data ships as an inline script before the bundle, so it exists
 * at alpine:init everywhere, Elementor editor preview included.
 */

if (! defined('ABSPATH')) exit;

add_action('wp_enqueue_scripts', function () {
  /** Filter: load the quote builder on this request? Default: the packages page only. */
  if (! apply_filters('hhqb_should_load', is_page('wedding-music-packages'))) return;

  $bundle = HHQB_PATH . 'assets/js/bundle.js';

  wp_register_script(
    'hh-quote-bundle',
    HHQB_URL . 'assets/js/bundle.js',
    [],
    file_exists($bundle) ? (string) filemtime($bundle) : HHQB_VERSION,
    ['strategy' => 'defer', 'in_footer' => true]
  );
  wp_add_inline_script(
    'hh-quote-bundle',
    'window.HHQB_DATA = ' . wp_json_encode(hhqb_get_quote_data()) . ';',
    'before'
  );

  wp_register_script(
    'alpinejs',
    HHQB_URL . 'assets/vendor/alpinejs/cdn.min.js',
    ['hh-quote-bundle'],
    HHQB_ALPINE_VERSION,
    ['strategy' => 'defer', 'in_footer' => true]
  );
  wp_enqueue_script('alpinejs');
});
