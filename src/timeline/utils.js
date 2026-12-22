/**
 * Shared helpers so the editor markup matches render.php.
 */

/**
 * Class names for the Timeline wrapper.
 *
 * @param {Object} attributes             Block attributes.
 * @param {string} attributes.layout      Layout: 'alternate' or 'single'.
 * @param {string} attributes.markerStyle Marker style: 'dot' or 'ring'.
 * @return {string} Space separated class names.
 */
export function getTimelineClassNames( { layout, markerStyle } ) {
	return [
		`has-${ layout || 'alternate' }-layout`,
		`has-marker-${ markerStyle || 'dot' }`,
	].join( ' ' );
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
