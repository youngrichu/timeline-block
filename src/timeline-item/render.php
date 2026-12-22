<?php
/**
 * Server render for a single Timeline Item.
 *
 * Available variables:
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered inner blocks (heading, paragraph, etc.).
 * @var WP_Block $block      Block instance.
 *
 * @package TimelineBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$timeline_item_date = isset( $attributes['date'] ) ? trim( $attributes['date'] ) : '';

$timeline_item_wrapper = array();
if ( ! empty( $attributes['isHighlighted'] ) ) {
	$timeline_item_wrapper['class'] = 'is-highlighted';
}
?>
<li <?php echo get_block_wrapper_attributes( $timeline_item_wrapper ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<span class="tb-timeline-item__marker" aria-hidden="true"></span>
	<?php if ( '' !== $timeline_item_date ) : ?>
		<p class="tb-timeline-item__date"><?php echo wp_kses( $timeline_item_date, array( 'strong' => array(), 'em' => array() ) ); ?></p>
	<?php endif; ?>
	<div class="tb-timeline-item__content">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are rendered and escaped by core. ?>
	</div>
</li>
