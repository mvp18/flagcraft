# FlagCraft — Learn All 195+ World Flags by Visual Pattern

A soothing, tactile flag-learning game that teaches **all 195 UN-recognized sovereign countries + 4 widely known territories (199 flags)** using **14 visual families**, customizable study plans, interactive shape building, drag-to-draw arrow matching, and optional *Fun With Flags* lore.

Zero build step. Zero dependencies. Works 100% offline with crisp procedural SVGs, and optionally syncs email accounts across devices with Supabase's free tier.

## Features
- **📚 Learn (Customizable Pace)**: Choose a **2, 3, 5, 7, or 14-day** plan; 14 visual families dynamically split across your schedule with 2-minute guided lessons, discovery cards, reverse visual picks, drag-arrow matching, and mistake redemption rounds.
- **🎯 Practice**: Rapid **Flag Sequence Rush** (2–4 flags in a row), **Match Pairs (45s)** with curved drag-and-drop arrows, **Twin Showdown**, **Quick 10-Flag Quiz**, and spaced-repetition **Review Mistakes**.
- **🎨 Flag Studio**: Interactive Montessori shape-and-color builder to morph and compare tricky lookalikes (UAE, Kuwait, Palestine, Jordan, Sudan, Nordics, Tricolors) plus Build-a-Flag Challenges.
- **🌍 All Flags, 🌌 2D t-SNE Cluster Map & 🤓 Fun With Flags Almanac**: Instant search across all 199 flags + an interactive **2D t-SNE Flag Similarity Cluster Map** (3 switchable lenses: *Color + Shape*, *Color Only*, *Shape Only*, hover magnification, glowing nearest-neighbor tethers, and word-cloud sizing by Mastery or Mistakes) + optional collapsible vexillology lore drawers and a 4-tab Almanac.
- **🎨 3 Soothing Palettes & Marimba Audio**: Switch live between *Linen & Sage*, *Matcha Cloud*, and *Twilight Cozy*, with Web Audio API wooden marimba chimes.
- **👤 Email Sign-Up & Progress Sync**: Works out of the box with local email profiles + Save Code transfer, and upgrades to cross-device cloud sync via free Supabase.

## Deploy to GitHub Pages (`mvp18.github.io/flagcraft`)
```bash
git init
git add .
git commit -m "Initial release of FlagCraft"
git branch -M main
git remote add origin https://github.com/mvp18/flagcraft.git
git push -u origin main
```
Then open **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**. Your app will be live at `https://mvp18.github.io/flagcraft/`.

## Optional: Enable Cloud Accounts & Live Multiplayer Rooms (Free Cloudflare R2 — 10 GB Free!)
FlagCraft ships with a ready-to-deploy Cloudflare Worker in [`cloudflare/worker.js`](cloudflare/worker.js) that uses **Cloudflare R2 (10 GB free/month, zero egress fees)** to power both **Email Accounts / Progress Sync** and **Live Group Multiplayer Rooms**:

1. Create a free account at [cloudflare.com](https://cloudflare.com) and enable **R2 Object Storage**.
2. Deploy the Worker in 60 seconds:
   ```bash
   cd cloudflare
   npx wrangler login
   npx wrangler r2 bucket create flagcraft-data
   npx wrangler secret put TOKEN_SECRET   # enter any long random string
   npx wrangler deploy
   ```
3. Paste your Worker URL (e.g. `https://flagcraft-api.<you>.workers.dev`) into `CLOUDFLARE_API_URL` inside `js/config.js` and push to GitHub!

*(Alternatively, `js/config.js` also supports Supabase's free tier for email auth.)*

## Related Flag Games, References & Credits
Traditional online flag quizzes inspired the motivation behind FlagCraft — most rely primarily on randomized 4-choice multiple-choice prompts, which test recall well once you already know flags, whereas FlagCraft focuses on teaching **visual patterns, shape commonalities, lookalike discrimination, and fast sequence recognition** from scratch:

### Existing Flag Quizzes & Games
- [Brush Ninja — Country Flags](https://brush.ninja/play/country-flags/)
- [World Geography Games — Flags of the World](https://world-geography-games.com/en/flags_world.html)
- [Encyclopaedia Britannica — Name That World Flag Quiz](https://www.britannica.com/quiz/name-that-world-flag)
- [Seterra (GeoGuessr) — Geography & Flag Quizzes](https://www.geoguessr.com/seterra)
- [Flagle — Daily Tile-Reveal Flag Puzzle](https://www.flagle.io)

### Vexillology Literature, Trivia Sources & Flag Assets
All historical facts, mathematical proportions, and vexillologist profiles in the **Did You Know?** section and **Fun With Flags Almanac** are cited inline and draw from these references:
- **Whitney Smith**, *Flags Through the Ages and Across the World* (McGraw-Hill, 1975) — [FIAV Tribute](https://fiav.org/whitney-smith/)
- **FIAV** (*Fédération internationale des associations de vexillologie*) — [fiav.org](https://fiav.org/) (International umbrella organization & Flag Identification System)
- **Ted Kaye / NAVA** — [*Good Flag, Bad Flag: How to Design a Great Flag*](https://nava.org/good-flag-bad-flag) (North American Vexillological Association)
- **Roman Mars** — [*Why city flags may be the worst-designed thing you've never noticed*](https://www.ted.com/talks/roman_mars_why_city_flags_may_be_the_worst_designed_thing_you_ve_never_noticed) (TED / 99% Invisible)
- **Flags of the World (FOTW)** — [crwflags.com/fotw/flags/](https://www.crwflags.com/fotw/flags/) (including [Schedule 1 of the Constitution of Nepal](https://www.crwflags.com/fotw/flags/np-const.html) geometric construction method)
- **Encyclopaedia Britannica** — [Flags of the World & Heraldry](https://www.britannica.com/topic/flag-heraldry)
- **Flagpedia** & **FlagCDN** — [flagpedia.net](https://flagpedia.net) / [flagcdn.com](https://flagcdn.com) (flag encyclopedia & optional high-resolution SVG coat-of-arms overlays)
- **Duolingo Learning UX Research** — [blog.duolingo.com](https://blog.duolingo.com/) (inspiration for customizable pace plans, micro-lessons, pair-matching, and mistake-review loops)
