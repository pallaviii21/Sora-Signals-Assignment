# SoraSignals — Crypto Arbitrage Intelligence Landing Page

A redesigned, responsive landing page and interactive product demonstration for **SoraSignals**, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Project Overview & Assignment Context

This repository implements the frontend landing experience for SoraSignals as a Full Stack Developer Intern hiring assignment. Rather than replicating the existing marketing site, it reimagines how SoraSignals introduces cryptocurrency arbitrage intelligence to both newer and experienced traders through a structured product-led flow:

**Understand → Experience → Evaluate → Trust → Compare → Convert**

## Design Concept

**SoraSignals — Precision in Every Spread**

The visual system combines quantitative financial intelligence clarity with a unified teal primary brand identity across both themes and restrained champagne/copper secondary accents:

- **Dark theme (default):** Layered charcoal and graphite surfaces (`#111418`, `#171B21`, `#1C2128`, `#222831`) paired with bright teal primary actions (`#2DD4BF`), muted champagne-copper secondary chart accents (`#DCAE99`, `#FDE4D0`), emerald positive figures (`#4ADE80`), and crisp slate typography (`#F1F5F9`).
- **Light theme:** Clean quantitative slate surfaces (`#F8FAFC`, `#F1F5F9`, `#FFFFFF`) paired with near-black typography (`#0F172A`), deep teal primary actions and brand accents (`#0F766E`, `#F0FDFA`), copper secondary chart accents (`#B57F69`), and emerald positive figures (`#047857`).
- **Typography:** `Space Grotesk` for display headings, `Geist` for interface copy and controls, and `IBM Plex Mono` strictly for tabular financial metrics, prices, percentages, and webhook JSON payloads.

## Key Improvements Over the Existing Landing Page

1. **Outcome-focused hero copy:** Replaces dense technical framing with *"Find the spread. See what remains."* and keeps a single clear primary/secondary CTA hierarchy.
2. **Product-first information architecture:** Explains arbitrage mechanics, demonstrates net-after-fee calculations, and showcases analytical tools before presenting subscription pricing or referral rewards.
3. **Eliminates visual clutter:** Replaces floating promotional cards, pill/badge overload, and repeated alternating image-text blocks with purposeful editorial compositions.
4. **Connected workflow narrative:** Links discovery, fee evaluation, liquidity depth, transfer route planning, and alerting into a cohesive journey.
5. **Clear separation of estimates vs. outcomes:** Marks all scanner rows, Z-scores, and simulator figures as illustrative demonstrations with explicit assumptions and disclaimers.
6. **Transparent feature comparison:** Presents pricing tiers (`Explorer`, `Starter`, `Pro`) alongside an expandable comparison table that marks unverified capabilities as *"See plan details"* instead of guessing.

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Theming:** `next-themes` (dark default with persisted light/dark toggle)
- **Typography:** `next/font/google` (`Space Grotesk`, `Geist`, `IBM Plex Mono`)
- **Icons:** `lucide-react`
- **Motion:** `motion` (`prefers-reduced-motion` aware)
- **Charts:** Lightweight, accessible custom SVG charts
- **Testing:** Node.js built-in test runner (`node:test`)

## Interactive Features Included

- **Sticky Navigation & Mobile Drawer:** Accessible `Product` and `Resources` dropdowns, keyboard Escape dismissal, smooth anchor scrolling, and theme persistence.
- **Signature Hero — The Arbitrage Engine:** Isometric multi-venue SVG intelligence core with animated data pathways and overlaid real HTML financial telemetry panels (`SOL/USDT`, `ETH/USDT`, `BTC/USDT`).
- **Market Spread Ticker:** Compact illustrative spread bar immediately below the hero with original geometric asset identifiers, routes, net spreads, and sparklines.
- **Full-Width Arbitrage Scanner:** Dedicated terminal section with market-type filtering (`All`, `CEX → CEX`, `CEX → DEX`, `DEX → CEX`, `DEX → DEX`), search by pair/venue/network, sortable estimated net return column, responsive mobile opportunity cards, and details panel with spread history chart.
- **Interactive Exchange Network:** Switchable cryptocurrency node diagram comparing primary and alternative buy/sell routes, trading/transfer fees, settlement duration, and estimated net returns.
- **Interactive Profit Simulator:** Preset (`$500`, `$1,000`, `$5,000`, `$10,000`) and custom inputs calculating quantity, gross spread, buy/sell trading fees, withdrawal/network fees, net profit, net ROI, and a proportional waterfall breakdown.
- **Core Market Intelligence Bento:** Interactive 50-level order book fill simulator, multi-range spread history chart (`1H`, `4H`, `24H`), mini net-vs-gross screener, execution route planner, fee-aware analysis, and alternative route comparisons.
- **Statistical Arbitrage & Pair Trading:** Switchable sample cointegrated pairs (`ETH / BTC`, `SOL / AVAX`, `ARB / OP`) with normalized two-asset SVG chart, Z-score deviation bands (`±2σ`), and accessible terminology tooltips.
- **SoraPilot AI Demo:** Predefined natural-language market query cards displaying structured route, fee, and liquidity breakdowns.
- **Alerts & Watchlist Preview:** Configurable threshold inputs, `Telegram` / `Email` / `Webhook` channel tabs, copy-to-clipboard JSON payload, and `localStorage`-persisted demo watchlist.
- **Security & Regional Controls:** Non-custodial architecture summary, simulated on-demand snapshot refresh, and illustrative country-specific exchange filter.
- **Pricing, Community, FAQ & Final CTA:** Three aligned subscription cards, expandable feature comparison table, platform-stated referral/reward terms, categorized accessible FAQ accordion, and full-width champagne conversion banner.

## Project Structure

```text
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/          # Navbar, mobile drawer, footer
│   ├── product/         # Interactive scanner, charts, simulator breakdown, AI, alerts, watchlist
│   ├── providers/       # ThemeProvider
│   ├── sections/        # Page sections in user-journey order
│   └── ui/              # Button, Container, SectionHeading, Tabs, Tooltip, Accordion, ThemeToggle
├── data/                # Centralized typed mock market data, pricing, FAQ, exchanges, AI responses
├── lib/                 # Calculations, formatters, className utility
├── tests/               # Profit calculation unit tests
└── types/               # Strict TypeScript domain models
```

## Local Setup & Build Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run tests, type-check, and lint:
   ```bash
   npm test
   npm run type-check
   npm run lint
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Mock Data & Calculation Assumptions

- **Illustrative data only:** This project does **not** connect to live exchange websockets, a real LLM backend, authentication services, or a trade execution engine. All market spreads, order book depths, pair-trading series, and AI responses are static illustrative datasets located in `data/`.
- **Profit calculation model (`lib/calculations.ts`):**
  - `quantity = tradeAmount / buyPrice`
  - `grossProceeds = quantity * sellPrice`
  - `grossProfit = grossProceeds - tradeAmount`
  - `buyFee = tradeAmount * (buyFeePct / 100)`
  - `sellFee = grossProceeds * (sellFeePct / 100)`
  - `totalFees = buyFee + sellFee + withdrawalFeeUsd + networkFeeUsd`
  - `netProfit = grossProfit - totalFees`
  - `netRoiPct = (netProfit / tradeAmount) * 100`
  - Assumes fixed buy/sell prices, sufficient liquidity at top levels, and fees paid separately. Real-world execution varies with slippage, market movement, fee tiers, and transfer times.

## Accessibility & Performance Considerations

- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, single `<h1>`, and logical heading hierarchy.
- Keyboard-operable tabs, dropdowns, mobile drawer, tooltips, and FAQ accordion with visible focus rings and `aria-live` feedback regions.
- High-contrast color combinations checked across both dark and light themes; financial direction uses signs (`+`/`-`) and icons alongside color.
- Minimal client-side JavaScript (server components used for static sections), `next/font/google` font optimization, lightweight custom SVG visualizations, and `prefers-reduced-motion` support.

## Deployment

Compatible with zero-config Vercel deployment (`next build`). Push the repository to GitHub/GitLab/Bitbucket and import it in Vercel using the default Next.js preset.

## Known Limitations

- Market scanner, pair-trading charts, regional exchange filters, and SoraPilot responses use static illustrative data rather than live exchange feeds.
- Alert previews and watchlist entries demonstrate frontend interactions locally (`localStorage`) without dispatching real Telegram, email, or webhook requests.
- External sign-up, login, pricing, blog, and guide links point to official `sorasignals.com` routes.
