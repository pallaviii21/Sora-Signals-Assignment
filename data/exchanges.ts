import type { ExchangeVenue } from "@/types/market";

export const SUPPORTED_EXCHANGES: ExchangeVenue[] = [
  {
    id: "binance",
    name: "Binance",
    kind: "CEX",
    regionNotes: "Subject to local entity availability",
    restrictedRegions: ["US", "CA"],
    typicalTakerFeePct: 0.1,
  },
  {
    id: "bybit",
    name: "Bybit",
    kind: "CEX",
    regionNotes: "Jurisdiction-dependent derivatives & spot access",
    restrictedRegions: ["US", "UK"],
    typicalTakerFeePct: 0.1,
  },
  {
    id: "okx",
    name: "OKX",
    kind: "CEX",
    regionNotes: "Regional platform variants apply",
    restrictedRegions: ["US", "CA"],
    typicalTakerFeePct: 0.1,
  },
  {
    id: "gateio",
    name: "Gate.io",
    kind: "CEX",
    regionNotes: "Verify country eligibility before routing",
    restrictedRegions: ["US", "CA"],
    typicalTakerFeePct: 0.15,
  },
  {
    id: "htx",
    name: "HTX",
    kind: "CEX",
    regionNotes: "Select international markets",
    restrictedRegions: ["US", "UK", "SG"],
    typicalTakerFeePct: 0.2,
  },
  {
    id: "uniswap",
    name: "Uniswap",
    kind: "DEX",
    regionNotes: "On-chain protocol across Ethereum & L2s",
    restrictedRegions: [],
    typicalTakerFeePct: 0.05,
  },
  {
    id: "raydium",
    name: "Raydium",
    kind: "DEX",
    regionNotes: "On-chain AMM & CLMM on Solana",
    restrictedRegions: [],
    typicalTakerFeePct: 0.25,
  },
];

export const PLATFORM_SPECS = [
  { label: "19+ CEX and DEX venues", detail: "Platform-stated venue coverage" },
  { label: "Up to 50 levels of order book depth", detail: "Fill-aware liquidity analysis" },
  { label: "12-second scanner refresh", detail: "Starter tier interval; sub-second API on Pro" },
] as const;

export const SAMPLE_REGIONS = [
  { code: "GLOBAL", label: "All venues (No regional filter)" },
  { code: "US", label: "United States (Illustrative filter)" },
  { code: "UK", label: "United Kingdom (Illustrative filter)" },
  { code: "SG", label: "Singapore (Illustrative filter)" },
  { code: "EU", label: "European Union (Illustrative filter)" },
] as const;
