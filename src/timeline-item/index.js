/**
 * Timeline Item (child) block registration.
 */
import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import metadata from './block.json';
import Edit from './edit';

registerBlockType( metadata.name, {
	edit: Edit,
	// The item wrapper is rendered by render.php; only the content is saved.
	save: () => <InnerBlocks.Content />,
} );
