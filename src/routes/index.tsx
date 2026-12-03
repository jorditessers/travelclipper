import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site/SiteHeader";
import { GlassCard, Eyebrow } from "@/components/site/Primitives";
import { FaqList } from "@/components/site/FaqList";
import { StayCard, StayDialog } from "@/components/site/ExampleStays";
import { Button } from "@/components/ui/button";
import { HOME_FAQ } from "@/lib/faq";
import { EXAMPLE_BOOKING, EXAMPLE_STAYS, eur, type ExampleStay } from "@/lib/example-stays";

const TITLE = "Holiday Clippers — Turn clips into bookings";
const DESCRIPTION =
  "Connecting independent holiday properties with guests and content creators. Create inspiring clips, share unique destinations and get rewarded for generating bookings.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

const FEATURED = EXAMPLE_STAYS.slice(0, 6);

function Index() {
  const [open, setOpen] = useState<ExampleStay | null>(null);
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="mx-auto max-w-3xl py-12 text-center md:py-20">
          <Eyebrow className="text-ink/70">The clipper-powered travel network</Eyebrow>
          <h1 className="mt-6 font-sans text-[34px] font-bold uppercase leading-[1.05] tracking-tight sm:text-[48px] md:text-[60px]">
            Create. Share. Turn people into clippers.{" "}
            <span className="block text-coral">Turn clips into bookings.</span>
          </h1>
          <p className="mt-6 text-[18px] font-medium sm:text-[20px]">More direct bookings. Less dependency. Full control.</p>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/60 sm:text-[16px]">
            Connecting independent holiday properties with guests and content creators. Create inspiring clips, share unique
            destinations and get rewarded for generating bookings.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="h-12 text-[15px] sm:px-8">
              <Link to="/auth" search={{ role: "accommodation_partner" }}>List your property</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-paper/60 text-[15px] sm:px-8">
              <Link to="/auth" search={{ role: "distribution_partner" }}>Become a Clipper</Link>
            </Button>
            <Button asChild size="lg" className="h-12 bg-coral text-[15px] text-paper hover:bg-coral/90 sm:px-8">
              <Link to="/browse"><Search className="size-4" /> Browse accommodations</Link>
            </Button>
          </div>
          <p className="mt-4 text-[13px] text-ink/50">Explore properties. Discover your earning potential. No sign-up required.</p>
        </section>

        <section className="border-t border-ink/10 py-12 md:py-16">
          <p className="text-center text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/55">
            Real content. Real bookings. Real rewards.
          </p>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Commissionable stays on Holiday Clippers</Eyebrow>
              <p className="mt-2 text-[14px] text-ink/60">
                Example earnings for a clipper on a {eur(EXAMPLE_BOOKING)} booking (70% of the commission pool).
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link to="/browse">View all stays</Link>
            </Button>
          </div>
          {/* Swipe on mobile, grid on larger screens */}
          <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {FEATURED.map((s) => (
              <StayCard key={s.name} stay={s} onOpen={() => setOpen(s)} className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none" />
            ))}
          </div>
          <Button asChild variant="outline" className="mt-4 w-full sm:hidden">
            <Link to="/browse">View all stays</Link>
          </Button>
        </section>

        <section className="grid gap-4 border-t border-ink/10 py-12 md:grid-cols-3 md:py-16">
          {[
            ["1", "Properties list their stay", "Add photos, set a commission and get reviewed. Guests always book directly with you."],
            ["2", "Clippers share it", "Creators and travel advisors share stays with their audience through a personal tracking link."],
            ["3", "Bookings get rewarded", "Every confirmed booking earns the clipper 70% of the commission. Paid out monthly."],
          ].map(([n, t, d]) => (
            <GlassCard key={n} className="p-6">
              <span className="grid size-9 place-items-center rounded-full bg-coral/15 font-bold text-coral">{n}</span>
              <h3 className="mt-4 text-[17px] font-semibold">{t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{d}</p>
            </GlassCard>
          ))}
          <div className="md:col-span-3">
            <Button asChild variant="outline">
              <Link to="/how-it-works">How it works</Link>
            </Button>
          </div>
        </section>

        <section className="grid gap-10 border-t border-ink/10 py-12 md:grid-cols-[0.8fr_1.2fr] md:py-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">Good to know</h2>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-ink/60">
              Free to join, guests book directly with the accommodation, and commission is only due on confirmed bookings.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/how-it-works" hash="faq">All questions</Link>
            </Button>
          </div>
          <FaqList items={HOME_FAQ} idPrefix="home" />
        </section>
      </main>
      <SiteFooter />
      <StayDialog stay={open} onClose={() => setOpen(null)} />
    </div>
  );
}
