# TECHNORYN AI website — Python migration foundation

This is an isolated Python Worker workspace. It is not wired into the production website, its existing static assets, routes, custom domain, or deployment.

## Preservation contract
- Existing HTML, CSS, images, icons, visible wording, layout, and animations remain untouched.
- Keep the existing static pages as the presentation layer.
- Add Python endpoints only for server-side capabilities that genuinely need them.
- Do not change DNS or deploy this Worker to the production domain during migration.

## Initial route
- GET /api/python/health — confirms that this isolated Python Worker can execute.

## Migration sequence
1. Map the current site's routes and browser-side behaviours.
2. Identify which behaviours genuinely need server-side logic.
3. Implement only those API routes in Python; avoid rewriting static presentation.
4. Run route, content, and visual regression checks.
5. Cut over only after the existing pages and interactions remain equivalent.

The main site is predominantly static. A wholesale rewrite into Python would add risk without improving its visual presentation; preserving the current HTML/CSS is the safest route to exact visual parity.
