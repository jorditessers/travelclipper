// Example stays for the public pages (homepage and Browse accommodations), so visitors can see
// what a clipper earns before signing up. Built from the demo stays; not live inventory.
import { DEMO_ACCOMMODATIONS } from "@/lib/demo-seed-data";

export const EXAMPLE_BOOKING = 2000;
export const CLIPPER_SHARE = 0.7;

const COUNTRY: Record<string, string> = {
  IT: "Italy", ES: "Spain", PT: "Portugal", GR: "Greece", ID: "Indonesia", NL: "Netherlands",
  FR: "France", AT: "Austria", TZ: "Tanzania", DK: "Denmark",
};

const NICHE_LABEL: Record<string, string> = {
  luxury: "Luxury", family: "Family", food_wine: "Food & wine", boutique: "Boutique", romantic: "Romantic",
  cycling: "Cycling", slow_travel: "Slow travel", design: "Design", wellness: "Wellness", lgbtq_friendly: "LGBTQ+ friendly",
  beach: "Beach", sustainable: "Sustainable", couples: "Couples", city: "City", adventure: "Adventure", mountains: "Mountains",
};
export const nicheLabel = (n: string) => NICHE_LABEL[n] ?? n.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

const photo = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const round1 = (n: number) => Math.round(n * 10) / 10;

export type ExampleStay = {
  name: string; place: string; type: string; niches: string[]; short: string; long: string; pricePerNight: number;
  guests: number; bedrooms: number; pool: number; share: number; earnOnExample: number; photo: string; photoLarge: string; photos: string[];
};

export const EXAMPLE_STAYS: ExampleStay[] = DEMO_ACCOMMODATIONS.map((a) => ({
  name: a.name,
  place: `${a.city}, ${a.region} · ${COUNTRY[a.country] ?? a.country}`,
  type: a.type.replace(/_/g, " "),
  niches: a.niches,
  short: a.short,
  long: a.long,
  pricePerNight: a.price,
  guests: a.guests,
  bedrooms: a.bedrooms,
  pool: a.pool,
  share: round1(a.pool * CLIPPER_SHARE),
  earnOnExample: Math.round(EXAMPLE_BOOKING * (a.pool / 100) * CLIPPER_SHARE),
  photo: photo(a.photos[0]!, 800),
  photoLarge: photo(a.photos[0]!, 1400),
  photos: a.photos.slice(1, 4).map((p) => photo(p, 600)),
}));

export const EXAMPLE_NICHES = [...new Set(EXAMPLE_STAYS.flatMap((s) => s.niches))];

export const eur = (n: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
