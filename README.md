# Roadie SmartStack

Decision-support app for independent delivery drivers: **will it fit, what does it really pay,
and which gigs are worth combining.** Installable on Android and iPhone as a Progressive Web App.
Works offline. All data stays on the phone.

> **Independent tool.** Not made by, endorsed by, or connected to Roadie. It never logs in to
> Roadie, never reads Roadie screens, and never submits, accepts or cancels anything. The driver
> types in what the offer shows and makes every decision.

> **A modeled fit is not a guarantee of real-world fit.** Manufacturer handling instructions,
> traffic law, vehicle limits and platform terms always come first. Use only while safely parked.

## What Phase 1 does

| Question | Where |
| --- | --- |
| Will these packages safely fit in our vehicle? | **Cargo → Will this load fit?**, and on every offer |
| How many identical items can we transport? | **Cargo → How many fit?** (50 × 30 × 6 TV box preset) |
| Which gigs should we submit offers for? | **Offers** (recommendation + 0–100 score + reasoning) |
| Which gigs are worth combining? | **Stack** (every combination ranked) |
| Best pickup and delivery sequence? | **Stack → details** |
| What will we actually earn after expenses? | Every offer and stack: net profit, per mile, per hour |
| How much does each gig add? | **Stack → details → What each gig adds** |
| Is the offer in front of me worth it, right now? | **Assess** |

Also included: vehicle measuring guide with diagrams, multiple cargo configurations, custom
cargo zones, television/fragile handling mode, deadline checks, duplicate-offer detection,
light/dark mode, JSON backup/restore, CSV export, configurable data retention, and clearly
labelled synthetic demo data.

**Not built yet** (Phase 2/3, listed in-app under More): screenshot OCR, live routing and
traffic, 3D cargo viewer, retailer profiles, earnings analytics, signed-in sync between drivers.
See [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md).

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run test       # unit and component tests (Vitest)
```

More scripts:

```bash
npm run preview        # serve the production build locally
npm run verify:build   # check dist/ is a deployable PWA (manifest, icons, service worker, relative URLs)
npm run test:e2e       # Playwright tests against dist/, served under the GitHub Pages sub-path
```

End-to-end tests need a browser once: `npx playwright install chromium`
(or use an installed Chrome: `PW_CHANNEL=chrome npm run test:e2e`). Run `npm run build` first.

No environment variables and no paid APIs are needed for Phase 1. `.env.example` documents the
variables later phases will use.

## First-time setup in the app

1. **Vehicle** → *Set up our vehicle*. The profile starts with only what is known: about 70 in of
   cargo length (unverified) and an uneven floor. Enter year/make/model and work through the
   measuring guide with a tape measure. Tick **Verified** only after re-checking.
   Guide: [docs/VEHICLE_MEASUREMENTS.md](docs/VEHICLE_MEASUREMENTS.md).
2. **Settings → Operating costs**: fuel price, your real MPG, per-mile maintenance/tires/depreciation.
3. Optionally **Settings → Load synthetic demo data** to explore first. Remove it before real use.

Until the required measurements exist, every cargo answer is *Insufficient data* — by design.

## Install on a phone

After deploying (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)), open the site on the phone:

- **iPhone (Safari):** Share → *Add to Home Screen* → Add.
- **Android (Chrome):** ⋮ menu → *Install app* (or *Add to Home screen*) → confirm.

Open it once while online; after that it works offline. Each phone keeps its own data — move
data between phones with **Settings → Download JSON backup / Restore**.

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — structure, data models, how to extend
- [docs/VEHICLE_MEASUREMENTS.md](docs/VEHICLE_MEASUREMENTS.md) — where and how to measure
- [docs/CALCULATION_METHODS.md](docs/CALCULATION_METHODS.md) — every formula and scoring rule
- [docs/SAFETY_RULES.md](docs/SAFETY_RULES.md) — cargo handling constraints
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — GitHub Pages and Vercel
- [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md) — what the model does not do

## Privacy and platform compliance

- No account, no server, no analytics, no third-party requests. Data is in the browser's IndexedDB.
- Customer addresses never leave the device unless you export a backup yourself.
- The app does not scrape, automate, spoof location, or interact with Roadie in any way, and it
  does not claim to know how Roadie assigns gigs. Thresholds are the driver's own preferences.
- Never commit API keys or tokens. Phase 2/3 secrets belong in server-side environment variables.

## License

MIT (see [LICENSE](LICENSE)). This was chosen as a default — change it before publishing if you
prefer different terms. "Roadie" is a trademark of its owner; this project is unaffiliated.
