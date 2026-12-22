<?php
/**
 * Plugin Name:       Timeline Block
 * Description:       A native block editor (Gutenberg) timeline: a parent Timeline block with nested Timeline Item blocks, alternating or single-column layouts, custom colours and an optional reveal-on-scroll effect.
 * Version:           1.0.0
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            Habtamu Endalamaw
 * Author URI:        https://github.com/youngrichu
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       timeline-block
 *
 * @package TimelineBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers both blocks from the compiled build folder.
 *
 * Each block is described by its own block.json, so styles, scripts and the
 * PHP render callback are wired up by WordPress core.
 *
 * @return void
 */
function timeline_block_register_blocks() {
	$blocks = array( 'timeline', 'timeline-item' );

	foreach ( $blocks as $block ) {
		register_block_type( __DIR__ . '/build/' . $block );
	}
}
add_action( 'init', 'timeline_block_register_blocks' );
