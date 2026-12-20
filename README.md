# Dolapo — UGC & Web3 portfolio

Static site, no build step. Deploy the folder as is (Vercel, Netlify, GitHub Pages).

## Adding videos
Everything lives in `data/site.js`.

1. Put the vertical video in `assets/videos/` (9:16, ideally under 15 MB).
2. Copy the example block in `videos`, fill in `tab`, `group`, `brand`, `title`, `note`, `src`.
3. A group with no videos shows "Coming soon" phones; once it has one, the empty phones disappear.

Analytics screenshots go in `results` the same way (`img` + `caption`).
Only put numbers on the site that Dolapo can show proof for.
