/**
 * The Timeline wrapper is rendered on the server by render.php.
 *
 * Only the nested Timeline Items are saved to post content, so the wrapper
 * markup can change in PHP later without block validation errors.
 */
import { InnerBlocks } from '@wordpress/block-editor';

export default function save() {
	return <InnerBlocks.Content />;
}
