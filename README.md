# Timeline Block

A native WordPress block editor (Gutenberg) timeline. It adds a **Timeline** block that holds any number of **Timeline Item** blocks. Each item has a date or label and free-form content, so editors can use headings, paragraphs, lists, images or buttons inside it.

![Timeline on the front end, alternating layout](screenshots/frontend-desktop.png)

## Features

- Parent and child blocks: Timeline only accepts Timeline Items, and Timeline Items can only live inside a Timeline.
- Two layouts: alternating two-column, which collapses to one column below 48em, or a single column.
- Two marker styles (solid dot or ring), passed down to the items through block context.
- Custom line and marker colours from the block sidebar, plus core colour, spacing and typography supports.
- "Highlight this item" option for key milestones.
- Optional reveal-on-scroll effect with `IntersectionObserver`. Content stays visible without JavaScript and for visitors who prefer reduced motion.
- Server-side rendering in PHP (`render.php`), so the wrapper markup can change without block validation errors in existing posts.
- Semantic, accessible markup: an ordered list (`<ol>` and `<li>`), with decorative markers hidden from screen readers.

| Editor | Mobile | Single column with ring markers |
| --- | --- | --- |
| ![Block editor view](screenshots/editor.png) | ![Mobile view](screenshots/frontend-mobile.png) | ![Single column, ring markers and custom colours](screenshots/frontend-single-ring.png) |

## Requirements

- WordPress 6.5 or later
- PHP 7.4 or later
- Node.js 20 or later (only for development)

## Installation

1. Download or clone this repository into `wp-content/plugins/timeline-block`.
2. Run `npm install` and `npm run build`. Or run `npm run plugin-zip` and upload the zip from **Plugins > Add New > Upload Plugin**.
3. Activate **Timeline Block**.
4. In the editor, insert the **Timeline** block and fill in the items.

## How it is built

```
timeline-block.php          Registers both blocks from build/ with register_block_type()
src/
  timeline/
    block.json              Attributes, supports, providesContext, inserter example
    edit.js                 Editor UI: InnerBlocks list + sidebar controls
    save.js                 Saves only the inner blocks (wrapper is rendered in PHP)
    render.php              Front-end wrapper, CSS custom properties, data-reveal flag
    utils.js                Shared class and style helpers so editor and PHP output match
    view.js                 Front-end reveal-on-scroll script
    style.scss              Front-end and editor styles (CSS custom properties)
    editor.scss             Editor-only adjustments
  timeline-item/
    block.json              Parent restriction, usesContext
    edit.js                 RichText date, highlight toggle, InnerBlocks template
    render.php              <li> wrapper, marker and sanitised date
```

A few decisions worth noting:

- **Dynamic wrappers, static content.** Both blocks save only their inner blocks. The wrappers come from `render.php`, which keeps saved post content clean and lets the markup evolve without deprecations.
- **CSS custom properties.** Colours and sizes are variables like `--tb-line-color` and `--tb-marker-size`, so themes can restyle the block without fighting specificity.
- **Responsive units.** Spacing uses `rem`, `em` and `clamp()` rather than fixed pixel values.
- **Escaping and sanitising.** Colours go through `sanitize_hex_color()`. The date allows only `<strong>` and `<em>` through `wp_kses()`. Wrapper attributes come from `get_block_wrapper_attributes()`.

## Development

```bash
npm install
npm start          # watch and rebuild while developing
npm run build      # production build into build/
npm run lint       # ESLint and Stylelint with the WordPress configs
npm run plugin-zip # installable zip
```

PHP follows the WordPress Coding Standards:

```bash
composer install
composer lint      # phpcs with the WordPress ruleset (phpcs.xml.dist)
```

## Licence

GPL-2.0-or-later. See [LICENSE](LICENSE).
