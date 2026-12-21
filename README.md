# RqJey

A static developer portfolio hosted with GitHub Pages.

## Structure
- index.html, styles.css, app.js — public homepage.
- data/content.json — editable project and news content.
- analyzer.html, analyzer.js — local Minecraft log analyzer.
- minecraft-tools.html, minecraft-tools.js — portal and XP calculators.
- admin/ — lightweight CMS editor.
- .github/workflows/publish-content.yml — validated CMS publishing workflow.
- old/ — complete archive of the previous website.

## CMS
Open /admin/, enter a GitHub token with repository Contents and Actions permissions, load the current JSON, edit it, and publish. The token stays in the current page session. Publishing is restricted to the repository owner workflow actor.
