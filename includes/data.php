<?php
/**
 * Quote data: reads the `package` and `add-on` posts (ACF) once per request
 * and returns the payload the front-end store is built from.
 *
 * Edit packages, prices, features and add-ons in WP Admin, not here.
 */

if (! defined('ABSPATH')) exit;

/**
 * Plain-text a value for the JSON payload. ACF/post titles can arrive
 * HTML-encoded, and Alpine's x-text prints text literally ("&#038;").
 */
function hhqb_plain($value)
{
  return is_string($value) ? html_entity_decode($value, ENT_QUOTES | ENT_HTML5, 'UTF-8') : $value;
}

/** "1,100" → 1100.0 (ACF price fields are Text). */
function hhqb_price($value)
{
  return (float) preg_replace('/[^0-9.]/', '', (string) $value);
}

function hhqb_get_quote_data()
{
  static $data = null;
  if ($data !== null) return $data;

  $data = ['packages' => [], 'styles' => []];
  if (! function_exists('get_field')) return $data;

  $posts = get_posts([
    'post_type'      => 'package',
    'posts_per_page' => -1,
    'orderby'        => 'menu_order title',
    'order'          => 'ASC',
  ]);
  if (! $posts) return $data;

  // Slug → label maps from the ACF select field config.
  $coverage_labels = get_field_object('coverage', $posts[0]->ID)['choices'] ?? [];
  $style_labels    = get_field_object('style', $posts[0]->ID)['choices'] ?? [];

  $styles = [];
  foreach ($posts as $post) {
    $coverage = get_field('coverage', $post->ID);
    $style    = get_field('style', $post->ID);
    if (! $coverage || ! $style) continue;

    $features = [];
    foreach ((array) get_field('features', $post->ID) as $row) {
      if (! empty($row['package_feature'])) $features[] = hhqb_plain($row['package_feature']);
    }

    $addons = [];
    foreach ((array) get_field('available_addons', $post->ID) as $row) {
      $addon = $row['addon'] ?? null;
      if (! $addon instanceof WP_Post) continue;
      $is_qty   = get_field('type', $addon->ID) === 'quantity';
      $addons[] = [
        'id'    => $addon->post_name,
        'label' => hhqb_plain(get_the_title($addon)),
        'price' => hhqb_price(get_field('price', $addon->ID)),
        'unit'  => hhqb_plain((string) get_field('unit_label', $addon->ID)),
        // Flat add-ons are max 1; quantity add-ons fall back to 4 if unset.
        'max'   => $is_qty ? max(1, (int) ($row['max_quantity'] ?: 4)) : 1,
      ];
    }

    // Style order = first appearance in package menu order.
    $styles[$style] = hhqb_plain($style_labels[$style] ?? $style);

    $data['packages'][] = [
      'id'            => $post->ID,
      'style'         => $style,
      'coverage'      => $coverage,
      'coverageLabel' => hhqb_plain($coverage_labels[$coverage] ?? $coverage),
      'label'         => hhqb_plain(get_the_title($post)),
      'price'         => hhqb_price(get_field('price', $post->ID)),
      'description'   => hhqb_plain((string) get_field('short_description', $post->ID)),
      'features'      => $features,
      'addons'        => $addons,
    ];
  }

  foreach ($styles as $slug => $label) {
    $data['styles'][] = ['slug' => $slug, 'label' => $label];
  }

  return $data;
}
