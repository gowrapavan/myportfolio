# Design notes (v10)

## The idea
A calm, conventional portfolio: one sticky top bar, one centred column, one list style per kind of content.
The first impression for a client or recruiter is "clear, organised, real work", so nothing is decorative and nothing needs explaining.
The only app-like touches are ones a visitor can actually use: the Ctrl/Cmd+K palette, visible focus states, and the AI Twin.

## Tokens (src/styles/tokens.css)
- Colour: six names per theme (bg, surface, ink, muted, line, accent). Sky blue, navy, slate only. Text and buttons use --accent-ink (#0369a1 light, #7dd3fc dark) for AA contrast.
- Type: IBM Plex Sans, 13 / 14 / 16 / 18 / 22 / 32 / 64 (fluid). Body is 16px.
- Spacing: 4px base, --s-1 … --s-9. Sections are separated by --s-8.
- Radii: 4px small atoms, 8px content, 12px floating layers. Nothing is a pill.
- Shadow: one, for floating layers only (chat, palette, mobile menu).
- Motion: one entrance on the home intro; everything else only responds to a click or key press (120ms).

## Layout rules
- Content width is --content-max (1040px) on every page, including articles. Embedded apps (/logs, /goal4u, /ziloplay) are full width below the bar.
- Top bar: name, six links, search (Ctrl/Cmd+K), theme, Email me. Below 1000px the links move into a menu sheet.
- Projects: one row per project (screenshot, name, one-line summary, stack, links). The whole row opens the project page. The home page shows six; /projects shows all with a type filter.
- Project page: title, description, facts (status, type, stack), actions, screenshot, engineering notes.
- Experience: dated lists for work and education. No chart.
- Writing: five featured posts on the home page (the ones that document real projects); /posts is the full index grouped by year with a topic filter and search.
- Article: one 720px reading column with an "On this page" outline when there are three or more headings.
- No counts, no badges, no status dots. Status is words.
