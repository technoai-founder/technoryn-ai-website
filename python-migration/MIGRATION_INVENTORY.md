# TECHNORYN AI website migration inventory

## Source baseline
- Production source: existing `index.html`.
- The website is predominantly a static presentation with embedded CSS and small browser scripts.
- The existing page, text, artwork, styles, icons, spacing and animations are to remain unchanged.

## Browser behaviours to preserve
- Responsive text fitting.
- Navigation menu interaction.
- Existing group-intro/intro animation behaviour.
- Structured-data metadata.
- All current links, page routes and browser-visible behaviour.

## Python migration boundary
The isolated Python Worker can serve the repository's existing static files through the Cloudflare Assets binding and provide server-side API routes if a real server-side requirement is identified. Rewriting static HTML/CSS as Python would not improve the browser presentation and would risk visual changes.

The existing browser scripts remain necessary for DOM and animation behaviour unless separately replaced and verified. No new backend is introduced merely for the sake of changing languages.

## Migration gates
1. Preserve the existing static files byte-for-byte.
2. Do not alter wording, design, images, icons, CSS, animations or page routes.
3. Test every page and link, mobile/desktop layout, and existing browser interactions.
4. No DNS or production deployment until parity is demonstrated.

## Status
The isolated Python Worker foundation is configured to serve the current repository assets. It is not yet deployed and is not a replacement for the live website.
