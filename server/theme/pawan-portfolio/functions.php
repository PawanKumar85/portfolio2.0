<?php
if (!defined('ABSPATH')) { exit; }
add_action('after_setup_theme', function () { add_theme_support('title-tag'); });
add_filter('document_title_parts', function ($t) { if (is_front_page()) { $t['title'] = 'Pawan Kumar — Software Engineer'; $t['tagline'] = 'AI Systems / Streaming / Infrastructure'; } return $t; });
add_filter('show_admin_bar', '__return_false');
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
add_action('wp_enqueue_scripts', function () {
  wp_dequeue_style('wp-block-library'); wp_dequeue_style('global-styles'); wp_dequeue_style('classic-theme-styles');
}, 100);
