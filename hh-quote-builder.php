<?php
/**
 * Plugin Name:       HH Quote Builder
 * Description:       Wedding music package quote builder for Him & Her Music. Provides the [hh_quote_builder] shortcode (Alpine.js) that feeds an Elementor form on the packages page.
 * Version:           2.0.1
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Him & Her Music
 * Text Domain:       hh-quote-builder
 */

if (! defined('ABSPATH')) exit;

define('HHQB_VERSION', get_file_data(__FILE__, ['Version' => 'Version'])['Version']);
define('HHQB_ALPINE_VERSION', '3.17.1');
define('HHQB_PATH', plugin_dir_path(__FILE__));
define('HHQB_URL', plugin_dir_url(__FILE__));

require_once HHQB_PATH . 'includes/data.php';
require_once HHQB_PATH . 'includes/shortcodes.php';
require_once HHQB_PATH . 'includes/assets.php';
