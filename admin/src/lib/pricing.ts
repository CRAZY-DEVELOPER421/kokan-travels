/** Same pricing rules as the website, used when adding a booking by phone. */

export type Rates = { adult: number; senior: number; child: number };
export type GroupPkg = { id: string; pkg: string; name: string; size: number; price: number; childrenFree: boolean };
export type Pricing = { packages: Record<string, Rates>; groups: GroupPkg[] };
export type Mix = { adults: number; seniors: number; children: number };

export const AGE = {
  adult: { label: "Adults", range: "14 to 60 years" },
  senior: { label: "Seniors", range: "above 60 years" },
  child: { label: "Children", range: "below 14 years" },
} as const;

export type QuoteLine = { key: keyof Rates; label: string; range: string; n: number; rate: number; amount: number };
export type Quote = {
  lines: QuoteLine[];
  itemized: number;
  total: number;
  /** set when a group package is cheaper than paying per person */
  group: GroupPkg | null;
  saved: number;
};

export const EMPTY_PRICING: Pricing = { packages: {}, groups: [] };

export function quote(pkgId: string, mix: Mix, pricing: Pricing): Quote {
  const r = pricing.packages[pkgId] ?? { adult: 0, senior: 0, child: 0 };
  const rows: [keyof Rates, number][] = [["adult", mix.adults], ["senior", mix.seniors], ["child", mix.children]];
  const lines: QuoteLine[] = rows
    .filter(([, n]) => n > 0)
    .map(([key, n]) => ({ key, label: AGE[key].label, range: AGE[key].range, n, rate: r[key], amount: r[key] * n }));
  const itemized = lines.reduce((s, l) => s + l.amount, 0);

  // Group packages cover paying members (adults and seniors). Children below 14 are free when childrenFree is set.
  const paying = mix.adults + mix.seniors;
  let best: { g: GroupPkg; total: number } | null = null;
  for (const g of pricing.groups) {
    if (g.pkg !== pkgId || paying < 1 || paying > g.size) continue;
    const total = g.price + (g.childrenFree ? 0 : r.child * mix.children);
    if (!best || total < best.total) best = { g, total };
  }
  if (best && best.total < itemized) return { lines, itemized, total: best.total, group: best.g, saved: itemized - best.total };
  return { lines, itemized, total: itemized, group: null, saved: 0 };
}

/** The smallest group package that would fit this many paying members, for the "try a group" hint. */
export function nextGroup(pkgId: string, paying: number, pricing: Pricing): GroupPkg | null {
  return pricing.groups.filter((g) => g.pkg === pkgId && g.size >= paying).sort((a, b) => a.size - b.size)[0] ?? null;
}
