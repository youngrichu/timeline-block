/**
 * Shared helpers so the editor markup matches render.php.
 */

/**
 * Class name for the Timeline wrapper.
 *
 * @param {Object} attributes        Block attributes.
 * @param {string} attributes.layout Layout: 'alternate' or 'single'.
 * @return {string} Class name.
 */
export function getTimelineClassNames( { layout } ) {
	return `has-${ layout || 'alternate' }-layout`;
}

/**
 * Inline CSS custom properties for the custom colours.
 *
 * @param {Object} attributes             Block attributes.
 * @param {string} attributes.lineColor   Custom line colour.
 * @param {string} attributes.markerColor Custom marker and date colour.
 * @return {Object} Style object for React.
 */
export function getTimelineStyle( { lineColor, markerColor } ) {
	const style = {};

	if ( lineColor ) {
		style[ '--tb-line-color' ] = lineColor;
	}

	if ( markerColor ) {
		style[ '--tb-marker-color' ] = markerColor;
	}

	return style;
}
