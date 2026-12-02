import Link from "next/link";
import { ArrowUpRight, ExternalLink, Gamepad2, Layers3, ShoppingCart, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { LinkButton, PageHero, PageSection, SectionHeading } from "@/components/site/PagePrimitives";

const kits = [
  {
    name: "AxiomCore",
    label: "THE ORIGINAL MMO KIT",
    description: "The original AxiomCore foundation for developers building persistent multiplayer game experiences.",
    details: ["MMO project foundation", "Reusable game systems", "Built for extension"],
    icon: Layers3,
  },
  {
    name: "AxiomCoreV2",
    label: "NEXT GENERATION MMO KIT",
    description: "The next evolution of AxiomCore, shaped around a newer foundation for MMO development workflows.",
    details: ["AxiomCore evolution", "Modern project foundation", "Designed to grow with your game"],
    icon: Sparkles,
  },
];

export default function GameKitsPage() {
  return <>
    <PageHero eyebrow="GAME KITS" title="AxiomCore MMO kits." description="Explore the AxiomCore foundations built to help MMO developers begin with stronger systems and more room to build their game.">
      <LinkButton href="/downloads">View releases</LinkButton>
    </PageHero>

    <PageSection>
      <SectionHeading eyebrow="AVAILABLE KITS" title="Choose your AxiomCore foundation." description="Each kit gives MMO projects a structured place to begin, with reusable systems and space for your own game design." />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {kits.map(({ name, label, description, details, icon: Icon }, index) => <article key={name} className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-primary/[0.08] blur-3xl transition-opacity group-hover:opacity-100" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4"><div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-6" /></div><Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">{label}</Badge></div>
            <p className="mt-8 text-sm font-semibold tracking-[0.18em] text-muted-foreground">0{index + 1}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">{name}</h2>
            <p className="mt-4 max-w-lg leading-7 text-muted-foreground">{description}</p>
            <ul className="mt-7 space-y-3 border-t border-border/60 pt-6 text-sm text-muted-foreground">{details.map((detail) => <li key={detail} className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-primary" />{detail}</li>)}</ul>
            <div className="mt-8 border-t border-border/60 pt-6">
              {name === "AxiomCore" ? <>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Available on marketplaces</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button type="button" disabled title="Add the Unity Asset Store listing URL to enable purchasing." className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-muted-foreground opacity-60 cursor-not-allowed">Unity Asset Store<ExternalLink className="size-4" /></button>
                  <button type="button" disabled title="Add the Fab listing URL to enable purchasing." className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-muted-foreground opacity-60 cursor-not-allowed">Fab Marketplace<ExternalLink className="size-4" /></button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Marketplace links will be available when the listings are live.</p>
              </> : <>
                <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Direct commercial license</p><p className="text-lg font-semibold text-foreground">$2,000 USD</p></div>
                <Link href="/checkout/axiomcore-v2" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90">Buy AxiomCoreV2<ShoppingCart className="size-4" /></Link>
                <a href="mailto:hello@fezexstudio.com?subject=AxiomCoreV2%20studio%20license" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Request a studio license<ArrowUpRight className="size-4" /></a>
              </>}
            </div>
          </div>
        </article>)}
      </div>
    </PageSection>

    <PageSection className="border-t border-border/60">
      <div className="grid gap-8 rounded-2xl border border-border bg-card p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div><div className="flex items-center gap-2 text-primary">
          <Gamepad2 className="size-4" />
          <p className="text-xs font-semibold tracking-[0.18em]">
            BUILT FOR MMO DEVELOPERS
          </p>
        </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
          Find the right starting point for your world.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          Contact the studio for release availability, documentation, and help choosing between AxiomCore and AxiomCoreV2.
        </p>
      </div><LinkButton href="/contact-us" secondary>Talk to the team</LinkButton></div>
    </PageSection>
  </>;
}
