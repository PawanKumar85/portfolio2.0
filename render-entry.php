<?php
define('ABSPATH', __DIR__ . '/');
function esc_url($u) { return htmlspecialchars((string) $u, ENT_QUOTES, 'UTF-8'); }
function get_template_directory_uri() { return ''; }
function get_template_directory() { return __DIR__; }
function wp_head() { echo "<title>Pawan Kumar — Software Engineer</title>\n"; }
function wp_footer() {}
require __DIR__ . '/theme.php';
