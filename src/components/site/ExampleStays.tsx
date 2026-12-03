import { Link } from "@tanstack/react-router";
import { BedDouble, Users } from "lucide-react";
import { EarnBadge } from "@/components/site/Primitives";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { EXAMPLE_BOOKING, eur, nicheLabel, type ExampleStay } from "@/lib/example-stays";

export function StayCard({ stay: s, onOpen, className }: { stay: ExampleStay; onOpen: () => void; className?: string }) {
  return (
    <button type="button" onClick={onOpen} aria-label={`View ${s.name}`}
      className={cn("glass group block overflow-hidden rounded-[22px] text-left transition hover:-translate-y-0.5", className)}>
      <img src={s.photo} alt={s.name} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full object-cover" />
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight">{s.name}</h3>
          <EarnBadge pct={s.share} className="mt-0.5 shrink-0" />
        </div>
        <p className="text-[13px] text-ink/55">{s.place}</p>
        <p className="text-[14px]">
          <span className="font-semibold text-moss">{eur(s.earnOnExample)}</span>
          <span className="text-ink/55"> on a {eur(EXAMPLE_BOOKING)} booking</span>
        </p>
      </div>
    </button>
  );
}

export function StayDialog({ stay, onClose }: { stay: ExampleStay | null; onClose: () => void }) {
  return (
    <Dialog open={!!stay} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl bg-cream p-0 sm:max-w-lg">
        {stay && (
          <>
            <img src={stay.photoLarge} alt={stay.name} className="aspect-[3/2] w-full object-cover" />
            <div className="space-y-5 p-5 sm:p-6">
              <div>
                <DialogTitle className="font-display text-2xl font-normal sm:text-3xl">{stay.name}</DialogTitle>
                <p className="mt-1 text-[13px] text-ink/55">{stay.place}</p>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink/65">
                <span className="inline-flex items-center gap-1.5"><Users className="size-3.5" /> Up to {stay.guests} guests</span>
                <span className="inline-flex items-center gap-1.5"><BedDouble className="size-3.5" /> {stay.bedrooms} {stay.bedrooms === 1 ? "bedroom" : "bedrooms"}</span>
                <span>From {eur(stay.pricePerNight)} / night</span>
              </div>
              <DialogDescription className="text-[14px] leading-relaxed text-ink/70">{stay.long}</DialogDescription>
              <div className="flex flex-wrap gap-1.5">
                {stay.niches.map((n) => <span key={n} className="rounded-full bg-mist px-2.5 py-0.5 text-[12px] text-ink/70">{nicheLabel(n)}</span>)}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  [`${stay.pool}%`, "Commission pool"],
                  [`${stay.share}%`, "Your share"],
                  [eur(stay.earnOnExample), `On ${eur(EXAMPLE_BOOKING)}`],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-xl border border-ink/10 bg-paper/50 px-1 py-3">
                    <p className="font-display text-lg sm:text-xl">{v}</p>
                    <p className="text-[10px] uppercase tracking-wider text-ink/45">{l}</p>
                  </div>
                ))}
              </div>
              <p className="text-[12px] text-ink/50">Example stay. Create a free clipper account to see live stays and get your own tracking link.</p>
              <Button asChild className="w-full bg-coral text-paper hover:bg-coral/90">
                <Link to="/auth" search={{ role: "distribution_partner" }}>Become a Clipper</Link>
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
