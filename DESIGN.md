# Design direction

Approved by the owner as prototype "J, Casebook light" (December 2026).

- **Identity:** a software studio for clients in Indonesia and abroad, with
  government and education work as its proof. Calm, formal and editorial,
  like a well-kept case file. Human-made, not a SaaS landing page.
- **Logo:** Pads Via (open ring, center dot, three hollow via pads), from
  `octopyid/brand`. Drawn inline by `src/components/Logo.astro` so it follows
  the theme.
- **Palette:** Tinta & Kobalt. Light theme `paper` (white, ink `#0f172a`,
  cobalt `#2f5bd8`), dark theme `ink` (`#0b1020`, text `#e8edf7`, accent
  `#7c9cff`). Cobalt is the one accent: primary buttons, links, the numbers in
  the services list and the logo dot.
- **Type:** Newsreader (serif) for headings, the editorial voice; Inter for
  text and interface.
- **Motif:** the hollow via pad from the logo marks product status, and the
  mark itself is a faint watermark in the hero (hidden on phones and in print).

## Decisions and reasons

- Small uppercase labels with wide tracking (`.label`) head each section and
  each field, the way a case file labels its fields. They stay small and quiet.
- Cards with 16px radius and 1px lines, no shadows: the page reads as paper.
- No motion beyond hover colors: the audience is institutions reading a
  proposal, not a product launch.
- Clients are listed by name only, with no logos, so every client looks equal
  and nothing depends on logo permissions. They appear once, as one row each,
  grouped by sector; the featured work repeats only the three case studies.
- The site is in English. Indonesian terms (SPK, BAST, PMB, SIAKAD) are put in
  plain English, with the Indonesian name in brackets only where a reader may
  meet it.
- The stack section lists only tools with public work to point at.
- Only real clients, products and numbers. Star counts come from GitHub at
  build time.

Dials: ENERGY 2 · RHYTHM 2 · MOTION 1.
