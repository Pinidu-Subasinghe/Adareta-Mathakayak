import type { TicketPriceRecord } from "@/db/schema";

export type TicketCardThemeId =
  | "auto"
  | "pearl_blossom"
  | "blush_rose"
  | "champagne_rose"
  | "deep_velvet"
  | "imperial_gold";

export interface TicketThemeStyle {
  id: Exclude<TicketCardThemeId, "auto">;
  label: string;
  tierTag: string;
  isDark: boolean;
  cardClass: string;
  accentBarClass: string;
  titleClass: string;
  subtitleClass: string;
  priceClass: string;
  perkTextClass: string;
  perkIconClass: string;
  dividerClass: string;
  tierPillClass: string;
}

export const TICKET_THEME_OPTIONS: Array<{
  value: TicketCardThemeId;
  label: string;
}> = [
  { value: "auto", label: "Auto Hierarchy (Smart by Tier & Price)" },
  { value: "pearl_blossom", label: "Tier 1 — Pearl Blossom (Entry / General)" },
  { value: "blush_rose", label: "Tier 2 — Blush Rose (Standard)" },
  {
    value: "champagne_rose",
    label: "Tier 3 — Champagne Rose-Gold (Together / Couple)",
  },
  { value: "deep_velvet", label: "Tier 4 — Deep Velvet Crimson (VIP)" },
  {
    value: "imperial_gold",
    label: "Tier 5 — Imperial Velvet & Gold (VVIP / Lounge)",
  },
];

const THEMES: Record<Exclude<TicketCardThemeId, "auto">, TicketThemeStyle> = {
  pearl_blossom: {
    id: "pearl_blossom",
    label: "Pearl Blossom",
    tierTag: "Classic Entry",
    isDark: false,
    cardClass:
      "bg-gradient-to-b from-white via-[#fffbfd] to-[#fff4f8] border border-[#f3c6d8] shadow-[0_14px_34px_-18px_rgba(157,23,77,0.2)] text-[#47081e]",
    accentBarClass: "bg-gradient-to-r from-[#f9a8d4] via-[#f472b6] to-[#fbcfe8]",
    titleClass: "text-[#520b23]",
    subtitleClass: "text-[#8a4a63]",
    priceClass: "text-[#8b1840]",
    perkTextClass: "text-[#5c253b]",
    perkIconClass: "text-[#db2777]",
    dividerClass: "border-[#9d174d]/12",
    tierPillClass: "bg-[#fff0f6] text-[#9d174d] border-[#f9a8d4]",
  },
  blush_rose: {
    id: "blush_rose",
    label: "Blush Rose",
    tierTag: "Rose Edition",
    isDark: false,
    cardClass:
      "bg-gradient-to-br from-[#fff0f6] via-[#fce2ee] to-[#f8cde0] border border-[#ec4899]/35 shadow-[0_18px_38px_-18px_rgba(190,24,93,0.28)] text-[#47081e]",
    accentBarClass: "bg-gradient-to-r from-[#ec4899] via-[#be185d] to-[#f472b6]",
    titleClass: "text-[#5b0b29]",
    subtitleClass: "text-[#83284b]",
    priceClass: "text-[#9d174d]",
    perkTextClass: "text-[#581c36]",
    perkIconClass: "text-[#be185d]",
    dividerClass: "border-[#be185d]/20",
    tierPillClass: "bg-white/75 text-[#831843] border-[#f472b6]/50",
  },
  champagne_rose: {
    id: "champagne_rose",
    label: "Champagne Rose-Gold",
    tierTag: "Signature Pass",
    isDark: false,
    cardClass:
      "bg-gradient-to-br from-[#fff8ee] via-[#fde9ec] to-[#f9d7df] border-2 border-[#d49b46]/60 shadow-[0_20px_42px_-16px_rgba(180,110,45,0.3)] text-[#47081e]",
    accentBarClass: "bg-gradient-to-r from-[#e5b963] via-[#c68934] to-[#ec4899]",
    titleClass: "text-[#5b0b29]",
    subtitleClass: "text-[#7d4932]",
    priceClass: "text-[#975a1e]",
    perkTextClass: "text-[#592434]",
    perkIconClass: "text-[#c68934]",
    dividerClass: "border-[#c68934]/25",
    tierPillClass: "bg-[#fff6e5] text-[#8c531c] border-[#e5b963]",
  },
  deep_velvet: {
    id: "deep_velvet",
    label: "Deep Velvet Crimson",
    tierTag: "VIP Experience",
    isDark: true,
    cardClass:
      "bg-gradient-to-br from-[#88173f] via-[#660f2e] to-[#46071d] border border-[#f9a8d4]/35 shadow-[0_22px_48px_-16px_rgba(75,9,32,0.55)] text-white",
    accentBarClass: "bg-gradient-to-r from-[#f9a8d4] via-[#f2cd7a] to-[#f472b6]",
    titleClass: "text-[#fff5e1]",
    subtitleClass: "text-[#f9c6da]",
    priceClass: "text-[#f7d894]",
    perkTextClass: "text-[#fde8f0]",
    perkIconClass: "text-[#f9a8d4]",
    dividerClass: "border-white/15",
    tierPillClass: "bg-white/15 text-[#fff5e1] border-[#f9c6da]/40",
  },
  imperial_gold: {
    id: "imperial_gold",
    label: "Imperial Velvet & Gold",
    tierTag: "Royal Prestige",
    isDark: true,
    cardClass:
      "bg-gradient-to-br from-[#45071d] via-[#5e0b28] to-[#290310] border-2 border-[#e5b963]/75 ring-2 ring-[#e5b963]/20 shadow-[0_26px_54px_-14px_rgba(52,5,21,0.68)] text-white",
    accentBarClass: "bg-gradient-to-r from-[#fff0c2] via-[#e5b963] to-[#b87c2a]",
    titleClass: "text-[#fff3cc]",
    subtitleClass: "text-[#f7d894]",
    priceClass: "text-[#ffe29a]",
    perkTextClass: "text-[#fff0f5]",
    perkIconClass: "text-[#f2cd7a]",
    dividerClass: "border-[#e5b963]/30",
    tierPillClass: "bg-[#e5b963]/20 text-[#ffe29a] border-[#e5b963]/60",
  },
};

const HIERARCHY_ORDER: Array<Exclude<TicketCardThemeId, "auto">> = [
  "pearl_blossom",
  "blush_rose",
  "champagne_rose",
  "deep_velvet",
  "imperial_gold",
];

function inferThemeFromName(
  name: string
): Exclude<TicketCardThemeId, "auto"> | null {
  const n = name.toLowerCase();
  if (
    n.includes("vvip") ||
    n.includes("platinum") ||
    n.includes("lounge") ||
    n.includes("table") ||
    n.includes("royal")
  ) {
    return "imperial_gold";
  }
  if (n.includes("vip") || n.includes("gold") || n.includes("front")) {
    return "deep_velvet";
  }
  if (
    n.includes("together") ||
    n.includes("togather") ||
    n.includes("couple") ||
    n.includes("duo") ||
    n.includes("pair") ||
    n.includes("love") ||
    n.includes("twin")
  ) {
    return "champagne_rose";
  }
  if (
    n.includes("silver") ||
    n.includes("balcony") ||
    n.includes("seated") ||
    n.includes("standard")
  ) {
    return "blush_rose";
  }
  if (
    n.includes("general") ||
    n.includes("standing") ||
    n.includes("early") ||
    n.includes("bronze")
  ) {
    return "pearl_blossom";
  }
  return null;
}

/**
 * Resolves a distinct, escalating visual theme for every ticket tier so sibling
 * categories (e.g. General, Together Pass, VIP, VVIP) never collapse into the same color.
 */
export function resolveTicketThemes(
  tiers: TicketPriceRecord[]
): Map<string, TicketThemeStyle> {
  const result = new Map<string, TicketThemeStyle>();
  if (tiers.length === 0) return result;

  // Sort by price ascending to establish natural hierarchy rank
  const sortedByPrice = [...tiers].sort((a, b) => a.priceLkr - b.priceLkr);
  const priceRankMap = new Map<string, number>();
  sortedByPrice.forEach((t, idx) => priceRankMap.set(t.id, idx));

  const used = new Set<Exclude<TicketCardThemeId, "auto">>();

  for (const tier of sortedByPrice) {
    const explicit = tier.cardTheme as TicketCardThemeId | undefined;
    if (explicit && explicit !== "auto" && explicit in THEMES) {
      const style = THEMES[explicit];
      result.set(tier.id, style);
      used.add(style.id);
      continue;
    }

    const rank = priceRankMap.get(tier.id) ?? 0;
    const total = sortedByPrice.length;
    const nameMatch = inferThemeFromName(tier.name);

    let chosen: Exclude<TicketCardThemeId, "auto">;
    if (nameMatch && !used.has(nameMatch)) {
      chosen = nameMatch;
    } else if (tier.isHighlighted && !used.has("deep_velvet")) {
      chosen = "deep_velvet";
    } else {
      // Spread across hierarchy based on price position
      const scaledIdx =
        total === 1
          ? 2
          : Math.round((rank / (total - 1)) * (HIERARCHY_ORDER.length - 1));
      let candidate = HIERARCHY_ORDER[scaledIdx] ?? "pearl_blossom";
      if (used.has(candidate)) {
        const nextUnused = HIERARCHY_ORDER.find((t) => !used.has(t));
        if (nextUnused) candidate = nextUnused;
      }
      chosen = candidate;
    }

    used.add(chosen);
    result.set(tier.id, THEMES[chosen]);
  }

  return result;
}
