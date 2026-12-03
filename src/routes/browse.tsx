import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteHeader";
import { Eyebrow } from "@/components/site/Primitives";
import { StayCard, StayDialog } from "@/components/site/ExampleStays";
import { Button } from "@/components/ui/button";
import { EXAMPLE_BOOKING, EXAMPLE_STAYS, eur, nicheLabel, type ExampleStay } from "@/lib/example-stays";

const TITLE = "Browse accommodations — Holiday Clippers";
const DESCRIPTION = "Explore independent stays and see what you earn as a clipper on every booking. No sign-up required.";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Page,
});

const FILTERS = ["all", "luxury", "family", "wellness", "food_wine", "design", "beach", "romantic"] as const;
type Filter = (typeof FILTERS)[number];

function Page() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<ExampleStay | null>(null);
  const stays = EXAMPLE_STAYS.filter((s) => filter === "all" || s.niches.includes(filter));
  return (
    <div className="min-h-screen bg-cream text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-10 text-center sm:py-14">
          <Eyebrow>Browse accommodations</Eyebrow>
          <h1 className="mx-auto mt-4 max-w-2xl font-sans text-[30px] font-bold uppercase leading-[1.05] tracking-tight sm:text-[44px]">
            See what you can <span className="text-coral">earn</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/65">
            Explore properties. Discover your earning potential. No sign-up required. Amounts are examples for a{" "}
            {eur(EXAMPLE_BOOKING)} booking, with 70% of the commission pool going to you.
          </p>
        </section>

        <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" role="group" aria-label="Filter stays">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
            {FILTERS.map((f) => (
              <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} aria-pressed={filter === f}
                onClick={() => setFilter(f)} className="shrink-0">
                {f === "all" ? "All" : nicheLabel(f)}
              </Button>
            ))}
          </div>
        </div>

        <section className="grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {stays.map((s) => <StayCard key={s.name} stay={s} onOpen={() => setOpen(s)} />)}
        </section>

        <section className="mb-16 rounded-[26px] bg-ink px-6 py-10 text-center text-paper sm:px-10">
          <h2 className="font-sans text-[24px] font-bold uppercase leading-tight tracking-tight sm:text-[32px]">Turn clips into bookings</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-paper/70">
            Create a free clipper account to see all live stays, get your personal tracking link and earn on every booking.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-coral text-paper hover:bg-coral/90">
              <Link to="/auth" search={{ role: "distribution_partner" }}>Become a Clipper</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-paper/30 bg-transparent text-paper hover:bg-paper/10 hover:text-paper">
              <Link to="/auth" search={{ role: "accommodation_partner" }}>List your property</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
      <StayDialog stay={open} onClose={() => setOpen(null)} />
    </div>
  );
}
