/**
 * Editor view for the Timeline block.
 */
import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	PanelColorSettings,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';

import { getTimelineClassNames, getTimelineStyle } from './utils';

const ALLOWED_BLOCKS = [ 'youngrichu/timeline-item' ];

const TEMPLATE = [
	[ 'youngrichu/timeline-item', {} ],
	[ 'youngrichu/timeline-item', {} ],
];

export default function Edit( { attributes, setAttributes } ) {
	const { layout, markerStyle, revealOnScroll, lineColor, markerColor } =
		attributes;

	const blockProps = useBlockProps( {
		className: getTimelineClassNames( attributes ),
		style: getTimelineStyle( attributes ),
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'tb-timeline__list' },
		{
			allowedBlocks: ALLOWED_BLOCKS,
			template: TEMPLATE,
			orientation: 'vertical',
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Timeline settings', 'timeline-block' ) }
				>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Layout', 'timeline-block' ) }
						value={ layout }
						options={ [
							{
								label: __(
									'Alternating (two columns)',
									'timeline-block'
								),
								value: 'alternate',
							},
							{
								label: __( 'Single column', 'timeline-block' ),
								value: 'single',
							},
						] }
						help={ __(
							'Alternating layouts switch to a single column on small screens.',
							'timeline-block'
						) }
						onChange={ ( value ) =>
							setAttributes( { layout: value } )
						}
					/>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Marker style', 'timeline-block' ) }
						value={ markerStyle }
						options={ [
							{
								label: __( 'Solid dot', 'timeline-block' ),
								value: 'dot',
							},
							{
								label: __( 'Ring', 'timeline-block' ),
								value: 'ring',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { markerStyle: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Reveal items on scroll',
							'timeline-block'
						) }
						help={ __(
							'Items fade in as they scroll into view. Skipped for visitors who prefer reduced motion.',
							'timeline-block'
						) }
						checked={ revealOnScroll }
						onChange={ ( value ) =>
							setAttributes( { revealOnScroll: value } )
						}
					/>
				</PanelBody>
				<PanelColorSettings
					title={ __( 'Timeline colours', 'timeline-block' ) }
					initialOpen={ false }
					colorSettings={ [
						{
							label: __( 'Line', 'timeline-block' ),
							value: lineColor,
							onChange: ( value ) =>
								setAttributes( { lineColor: value } ),
						},
						{
							label: __( 'Markers and dates', 'timeline-block' ),
							value: markerColor,
							onChange: ( value ) =>
								setAttributes( { markerColor: value } ),
						},
					] }
				/>
			</InspectorControls>

			<div { ...blockProps }>
				<ol { ...innerBlocksProps } />
			</div>
		</>
	);
}
