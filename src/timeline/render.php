<?php
/**
 * Server render for the Timeline block.
 *
 * Available variables:
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered Timeline Items.
 * @var WP_Block $block      Block instance.
 *
 * @package TimelineBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$timeline_layout = isset( $attributes['layout'] ) && 'single' === $attributes['layout'] ? 'single' : 'alternate';
$timeline_marker = isset( $attributes['markerStyle'] ) && 'ring' === $attributes['markerStyle'] ? 'ring' : 'dot';
$timeline_reveal = ! isset( $attributes['revealOnScroll'] ) || (bool) $attributes['revealOnScroll'];

$timeline_styles = array();

$timeline_line_color = isset( $attributes['lineColor'] ) ? sanitize_hex_color( $attributes['lineColor'] ) : '';
if ( $timeline_line_color ) {
	$timeline_styles[] = '--tb-line-color:' . $timeline_line_color;
}

$timeline_marker_color = isset( $attributes['markerColor'] ) ? sanitize_hex_color( $attributes['markerColor'] ) : '';
if ( $timeline_marker_color ) {
	$timeline_styles[] = '--tb-marker-color:' . $timeline_marker_color;
}

$timeline_wrapper = array(
	'class' => 'has-' . $timeline_layout . '-layout has-marker-' . $timeline_marker,
);

if ( $timeline_styles ) {
	$timeline_wrapper['style'] = implode( ';', $timeline_styles ) . ';';
}

if ( $timeline_reveal ) {
	$timeline_wrapper['data-reveal'] = 'true';
}
?>
<div <?php echo get_block_wrapper_attributes( $timeline_wrapper ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<ol class="tb-timeline__list">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are rendered and escaped by core. ?>
	</ol>
</div>
