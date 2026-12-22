/**
 * Front-end behaviour: reveal Timeline Items as they scroll into view.
 *
 * Items stay visible when JavaScript is off, when IntersectionObserver is
 * missing, and for visitors who prefer reduced motion. The hidden state is
 * only applied once this script adds the `has-reveal` class.
 */
const SELECTOR = '.wp-block-youngrichu-timeline[data-reveal="true"]';
const ITEM_SELECTOR = '.wp-block-youngrichu-timeline-item';

function initReveal() {
	const timelines = document.querySelectorAll( SELECTOR );

	if ( ! timelines.length || ! ( 'IntersectionObserver' in window ) ) {
		return;
	}

	if ( window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
		return;
	}

	const observer = new window.IntersectionObserver(
		( entries ) => {
			entries.forEach( ( entry ) => {
				if ( entry.isIntersecting ) {
					entry.target.classList.add( 'is-revealed' );
					observer.unobserve( entry.target );
				}
			} );
		},
		{ rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
	);

	timelines.forEach( ( timeline ) => {
		timeline.classList.add( 'has-reveal' );
		timeline
			.querySelectorAll( ITEM_SELECTOR )
			.forEach( ( item ) => observer.observe( item ) );
	} );
}

if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', initReveal );
} else {
	initReveal();
}
