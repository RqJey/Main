# RqJey — Obsidian Editorial

## Creative direction
A personal developer archive with the restraint of an independent design studio. Warm, tactile, quiet and confident. No dashboard template, no gradient-heavy SaaS tropes, no three-equal-card hero.

## Visual language
- Primary canvas: warm obsidian #110E0D.
- Surfaces: translucent warm charcoal with 12–18px backdrop blur.
- Text: soft alabaster #F3EFEA; secondary warm grey #A39B93.
- Accent: monochrome alabaster CTA; subtle stone/bronze details only.
- Display: Plus Jakarta Sans, tight tracking and compact line-height.
- Body: Manrope.
- UI: thin low-contrast borders, capsule controls, 20–28px panel radii.

## Composition
- Floating glass navigation.
- Centered editorial hero with oversized two-line statement and orbital maker's mark.
- One asymmetrical featured-project panel followed by a quiet searchable archive.
- Asymmetric toolbox Bento: one large diagnostic tool and two smaller utilities.
- Editorial about section and compact field-notes list.

## Interaction
- Progressive reveal with a restrained 18px lift.
- Hover states lift by 1–3px and strengthen borders.
- Filters and search remain keyboard-accessible native controls.
- Mobile navigation collapses into a compact menu.
- All motion respects prefers-reduced-motion.

## Implementation
Static GitHub Pages. Vanilla HTML, CSS and JavaScript. No frontend framework, runtime UI library, or build step. Project content remains in data/content.json; release metadata is read live from the public GitHub Releases API. Download actions select the most recently uploaded asset, while the details dialog exposes the release notes and every attached version/file. The CMS and publishing workflow are retained.
