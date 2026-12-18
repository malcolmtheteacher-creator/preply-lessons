# Storybook style guide (the house look: Malcolm, 18 Dec 2026)

EVERY new lesson, dashboard, menu page or tool on this site uses this look. Do not use the old purple look (#667eea / #764ba2 gradients, white cards with shadows, Segoe UI, emoji icons as decoration).

## The five things that make it Storybook
1. **Paper, not screen.** Page background `#f3eee2`; cards `#fbf8f1` or `#fff`; thin 1px `#cfc4ad` outlines; rounded corners (10-16px); NO box-shadows, NO gradients.
2. **Serif type.** Georgia everywhere (18px body on lessons, 19px on dashboards). Buttons, tabs and small labels may use the system sans (`"Segoe UI", system-ui`).
3. **Five muted colours, no more.**
   | Role | Colour |
   |---|---|
   | Ink (text) | `#2a2824` (secondary `#5e574c`) |
   | Navy (buttons, links, active tab) | `#3d5a80` |
   | Ochre (headings, numbers, "start here") | `#9a6b2f` |
   | Green (right, done, progress) | `#6f8f5f` (text `#4a6b3c`) |
   | Clay red (wrong, warning) | `#b4472f` |
   Panel tints: cream `#f3e6c4`, sage `#e4ecdd`, sky `#dfe7ee`, blush `#f3e0d8`.
4. **Pictures that teach.** Hand-drawn inline SVG in flat colour (see the Storybook picture rules in CLAUDE.md): scene strips and idea diagrams, real Georgia text labels inside, `role="img"` and a plain-words `aria-label`. Never an emoji or stock icon in place of a picture.
5. **Everything light.** Dark panels are banned: "display" panels (a sentence, a pitch line, a spectrum) are CREAM with dark text. Text must be easy to read: body 16px or more, small words never lighter than `#4a4743` on cream.

## How to use it
- Link `storybook.css` LAST in `<head>`: `<link rel="stylesheet" href="storybook.css">`. It re-colours the usual class names (.container, .header, .tabs, .tab-button, .btn, .box, .rhythm-display, .pitch-display, .spectrum, .mouth-diagram, .decode-block, h1-h3). New pages should use those class names so it works with no extra CSS.
- Starting from scratch? Copy the look of `pronunciation_pathway_dashboard.html` (dashboard) or `pron_c1_01_rhythm_engine.html` (tabbed lesson).
- Colours set from JavaScript (right/wrong feedback) must use the table above: right `#6f8f5f`, wrong `#b4472f`.
- Before publishing, look at every tab in the browser and check the text is readable (this is what caught the dark sentence on 18 Dec).

## Already in this look
Pronunciation Pathway dashboard, its 7 lessons (pron_c1_00-06), the five Sound Check pages, the "menu" talk lessons, the Storybook-picture lessons. The older lesson library (thousands of pages) is NOT restyled; change a page only when asked, by adding the stylesheet link and checking it.

## Lessons the builders must follow
The english-lesson-builder skill's old default (white/grey page, purple #667eea accent) is superseded by this guide. Where the two disagree, this guide wins.
