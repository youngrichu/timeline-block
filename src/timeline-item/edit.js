/**
 * Editor view for a single Timeline Item.
 */
import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';

const TEMPLATE = [
	[
		'core/heading',
		{
			level: 3,
			placeholder: __( 'Milestone title', 'timeline-block' ),
		},
	],
	[
		'core/paragraph',
		{
			placeholder: __(
				'Describe what happened. Add images, lists or buttons too.',
				'timeline-block'
			),
		},
	],
];

export default function Edit( { attributes, setAttributes, context } ) {
	const { date, isHighlighted } = attributes;
	const markerStyle = context[ 'youngrichu/timeline/markerStyle' ] || 'dot';

	const blockProps = useBlockProps( {
		className: [
			`has-marker-${ markerStyle }`,
			isHighlighted && 'is-highlighted',
		]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'tb-timeline-item__content' },
		{ template: TEMPLATE, templateLock: false }
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Item settings', 'timeline-block' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Highlight this item', 'timeline-block' ) }
						help={ __(
							'Draws attention to a key milestone with a larger marker.',
							'timeline-block'
						) }
						checked={ isHighlighted }
						onChange={ ( value ) =>
							setAttributes( { isHighlighted: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<li { ...blockProps }>
				<span className="tb-timeline-item__marker" aria-hidden="true" />
				<RichText
					tagName="p"
					className="tb-timeline-item__date"
					aria-label={ __( 'Date or label', 'timeline-block' ) }
					placeholder={ __( 'Date or label', 'timeline-block' ) }
					allowedFormats={ [ 'core/bold', 'core/italic' ] }
					value={ date }
					onChange={ ( value ) => setAttributes( { date: value } ) }
				/>
				<div { ...innerBlocksProps } />
			</li>
		</>
	);
}
