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

// The marker style is set on the parent Timeline and arrives as block context.
$timeline_item_marker = $block->context['youngrichu/timeline/markerStyle'] ?? 'dot';
$timeline_item_class  = 'ring' === $timeline_item_marker ? 'has-marker-ring' : 'has-marker-dot';

if ( ! empty( $attributes['isHighlighted'] ) ) {
	$timeline_item_class .= ' is-highlighted';
}
?>
<li <?php echo get_block_wrapper_attributes( array( 'class' => $timeline_item_class ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<span class="tb-timeline-item__marker" aria-hidden="true"></span>
	<?php if ( '' !== $timeline_item_date ) : ?>
		<p class="tb-timeline-item__date">
		<?php
		echo wp_kses(
			$timeline_item_date,
			array(
				'strong' => array(),
				'em'     => array(),
			)
		);
		?>
											</p>
	<?php endif; ?>
	<div class="tb-timeline-item__content">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are rendered and escaped by core. ?>
	</div>
</li>
