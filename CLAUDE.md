# thinhho-site

Personal brand and link-directory site for Thinh Ho (@the.thinhho).
Live at https://the-thinhho.info. Hosted on Cloudflare Pages, auto-deployed
from the `main` branch on GitHub. Audience: Instagram visitors on phones,
and brand sponsors.

## File map
- `index.html`: the whole page. Editable content (name, links, captions,
  card text) lives in the clearly marked CONTENT section near the top.
- `style.css`: all styling. Colors and fonts are variables in `:root`.
- `script.js`: caption type-out animation only.
- `assets/`: images (portrait, favicon, share image).
- `CLAUDE.md`: this file.

## Hard rules
- Plain HTML, CSS and vanilla JS. No frameworks, no npm, no package.json,
  no build step, no bundlers.
- Do not create, rename or delete files or folders unless the prompt
  explicitly names them.
- Edit only the files named in the prompt. Do not "improve" anything
  outside the requested change.
- Never commit secrets: no API keys, tokens, account numbers or brokerage
  data. This repo is public.
- Do not add analytics or tracking scripts. Cloudflare injects Web
  Analytics automatically.
- The only external resource allowed is the Press Start 2P font
  (Google Fonts).
- Never run git commands (add, commit, push, reset, checkout or any other). Thinh runs all git commands himself.

## Design rules (calm 8-bit, based on Thinh's video style)
- Palette only:
  wall #2A1B24 / #33222B, mortar #1C1118, accent wall #5B3D50,
  ink #0D0A0C, cream #F2E6BE, tan #C8B88A, white #FFFFFF, grey #8C8590,
  yellow #F8D23C, cyan #5FD4F2, green #3FA85A / light #8EE3A0.
- Color meaning: green = primary/healthy, yellow = notice,
  cyan = info. No off-palette colors.
- Fonts: Press Start 2P for short labels only (name, buttons, chips,
  stat labels), at 8px or 16px, uppercase. All body text uses the system
  sans-serif stack, normal case.
- Pixel look comes from hard-edged box-shadow borders. No rounded
  corners, no soft shadows, no blur, no glow.
- Gradients are allowed only for the brick-wall pattern and the faint
  scanline overlay (both hard-stop repeating patterns).
- Motion: only (1) the caption type-out on load and (2) a 2px step nudge
  on button hover/tap. Both must be disabled under
  `prefers-reduced-motion: reduce`.
- Mobile first: design at 375px wide, then widen for desktop.

## Content rules
- Stats panel shows "---" placeholders until the live feeds exist.
- Portfolio card stays "Locked". When live: percentages only, delayed,
  real-money label, never dollar amounts.
- The "Not financial advice" disclaimer must stay visible and stay next
  to the portfolio card.

## Planned later (do NOT build until a prompt asks for it)
- Phase 8: `functions/` folder with `/go/<name>` redirect click counter (D1).
- Phase 9: daily social stats Worker (YouTube, Instagram, TikTok).
- Phase 10: portfolio snapshot pushed from orion1 (percentages only).

## How to check a change
1. Open `index.html` with Live Server.
2. Check at 375px width in dev tools, then desktop.
3. Click every link and confirm it opens the right place.
4. Commit with a short message describing the one change made.
