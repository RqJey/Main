# RqJey

A static developer portfolio hosted on GitHub Pages.

## Structure
- index.html, styles.css, app.js — public portfolio.
- data/content.json — projects and field notes.
- admin/ — private content editor.
- analyzer.html / analyzer.js — local Minecraft log analyzer.
- minecraft-tools.html / minecraft-tools.js — Minecraft calculators.
- subpages.css — shared styles for utility pages.
- old/ — historical website versions and archived sources.
- .github/workflows/ — content publishing and validation.

## CMS
Open /admin/, enter a GitHub token with repository Contents and Actions permissions, load the current JSON, edit it and publish. The token stays in the current page session.
