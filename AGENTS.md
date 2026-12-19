# Project instructions

- For Figma/design requests, read `.docs/figma-reference.md` first. It is gitignored project-local context with Figma file keys, frame/node IDs, page sections, colors, and typography notes.
- For repository layout and component responsibilities, read `.docs/project-structure.md`.
- Use Figma MCP to inspect the current target frame before making design decisions; treat the reference file as an index, not as a substitute for checking the live design.
- Never export, download, or extract project assets from Figma yourself. Use the assets the user has supplied. If an asset is missing, tell the user which layer or asset you need and ask them to export it.
- Font files have been supplied and connected; check `.docs/figma-reference.md` before changing the typography setup.
- Define all stylesheet color values in `app/assets/scss/_variables.scss` and reuse those SCSS variables throughout the app, including in component styles, gradients, borders, and shadows. Derive translucent colors from the shared variables. Do not declare color literals or local color variables in components.
- Write CSS lengths and font sizes in `rem` using `1px = 0.1rem` for design values. `border-radius` may follow the source design's unit.
- Viewport size breakpoints are an exception to the `rem` rule. Define them in `px` in `app/assets/scss/_breakpoints.scss` and reference the named SCSS variables in media queries. Reuse existing variables for matching thresholds.
- When adjusting a component's layout, keep its styles inside that component where possible. Avoid overriding child component styles from a parent; do so only when it is absolutely necessary.
- Use normal document flow for simple blocks that follow one another and Flexbox when they need alignment or spacing. Reserve CSS Grid for complex two-dimensional layouts.
- Name page-section components whose root element is `<section>` with the `*Section.vue` suffix (for example, `AboutSection.vue`).
- For horizontal carousels, make the scroll track full-bleed to the viewport edge; put horizontal padding on the heading and slides, not the outer container. Hide the native scrollbar while keeping native touch scrolling.
- Always render project images through the `<Image />` component; do not use raw `<img>` tags in feature/component templates.
- Keep media queries inside the rules for the elements they change. Do not gather selectors into a breakpoint-wide block at the end of a component stylesheet.
- Declare each selector only once per component stylesheet. Put its base declarations and all media queries in that one rule; merge repeated media queries for the same selector.
- Limit SCSS selector nesting that uses `&` to one level. Do not nest BEM child selectors inside another `&` selector.
- Do not run `npx nuxi build`, `npx nuxi prepare`, or `npx nuxi generate` unless explicitly requested. Use `npm run dev` for a functional check when needed.
- After implementing or changing a page layout, open `http://localhost:3000/` in a browser and visually compare the result with the current Figma frame. If the browser or local site cannot be opened or inspected, report the specific technical blocker.
