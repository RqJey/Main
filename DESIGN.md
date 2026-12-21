# RqJey — Tactile Obsidian Craft

## Creative direction
A tactile, quietly expressive personal developer archive. The site should feel made from warm dark material rather than assembled from a generic dark SaaS kit. The work leads; the chrome recedes.

## Visual language
- Primary canvas: deep warm obsidian, near-black brown rather than blue-black.
- Surfaces: matte charcoal glass with restrained translucency, fine full borders and soft offset shadows.
- Texture: extremely subtle noise and ambient light, never competing with text or content.
- Text: warm alabaster primary, muted stone secondary, restrained bronze/umber details.
- Display: Syne for a distinct, compact headline voice; Manrope for readable body and interface text.
- Controls: compact capsules, tactile hover lift, clear focus rings, calm states.

## Composition
- Floating capsule navigation.
- Broad, left-led hero with a generous text measure and a restrained orbital maker's mark to the right on desktop; stacked naturally on mobile.
- Featured project as a single asymmetrical showcase, followed by a searchable project archive.
- Asymmetric toolbox Bento with one leading diagnostic tool and supporting utilities.
- Editorial about section and compact field-notes list.
- The shared page shell is deliberately wide; the hero is not constrained to a narrow centered column.

## Interaction
- One coherent entrance rhythm, restrained hover lift and border response.
- Native search and category filters remain keyboard-accessible.
- Focus states use the warm palette and remain clearly visible.
- Mobile navigation stays compact; decorative cursor effects are not used on touch layouts.
- All motion respects prefers-reduced-motion.

## Implementation
Static GitHub Pages. Vanilla HTML, CSS and JavaScript. No frontend framework, runtime UI library, or build step. Project content remains in data/content.json; release metadata is read live from the public GitHub Releases API. Download actions select the most recently uploaded asset, while the details dialog exposes the release notes and every attached version/file. The CMS and publishing workflow are retained.
