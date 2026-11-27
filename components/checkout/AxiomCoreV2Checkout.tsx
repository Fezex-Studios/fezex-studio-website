"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Building2, Check, CircleHelp, Download, LockKeyhole, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const inclusions = [
  "AxiomCoreV2 commercial license",
  "Versioned product downloads",
  "Product documentation access",
  "Direct studio support channel",
];

export function AxiomCoreV2Checkout() {
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  return <div className="relative isolate min-h-screen overflow-hidden bg-background px-5 py-10 sm:px-8 lg:py-16">
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><div className="absolute left-1/2 top-[-16rem] size-[38rem] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[130px]" /><div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.12)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.12)_1px,transparent_1px)] bg-[size:64px_64px] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" /></div>

    <div className="mx-auto max-w-6xl">
      <Link href="/game-kits" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="size-4" />Back to game kits</Link>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
        <section className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-lg shadow-black/[0.04] backdrop-blur-sm sm:p-9">
          <div className="flex items-start gap-4"><div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><LockKeyhole className="size-5" /></div><div><p className="text-xs font-semibold tracking-[0.18em] text-primary">SECURE CHECKOUT</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">License AxiomCoreV2</h1><p className="mt-2 leading-7 text-muted-foreground">Enter the billing details for the studio or person who will own this commercial license.</p></div></div>

          <form className="mt-9 space-y-7">
            <fieldset><legend className="text-sm font-semibold">Contact details</legend><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="space-y-2 text-sm font-medium sm:col-span-2">Email address<Input className="h-11" type="email" placeholder="you@studio.com" autoComplete="email" /></label><label className="space-y-2 text-sm font-medium">First name<Input className="h-11" placeholder="First name" autoComplete="given-name" /></label><label className="space-y-2 text-sm font-medium">Last name<Input className="h-11" placeholder="Last name" autoComplete="family-name" /></label><label className="space-y-2 text-sm font-medium sm:col-span-2">Studio or company <span className="font-normal text-muted-foreground">(optional)</span><Input className="h-11" placeholder="Studio name" autoComplete="organization" /></label></div></fieldset>

            <fieldset className="border-t border-border/60 pt-7"><legend className="text-sm font-semibold">License type</legend><label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-primary/40 bg-primary/5 p-4"><input type="radio" name="license" defaultChecked className="mt-1 accent-primary" /><span className="flex-1"><span className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">Commercial license</span><span className="font-semibold">$2,000 USD</span></span><span className="mt-1 block text-sm leading-6 text-muted-foreground">For one studio or project under the AxiomCoreV2 license agreement.</span></span></label><Link href="mailto:hello@fezexstudio.com?subject=AxiomCoreV2%20enterprise%20license" className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-background p-4 text-sm transition-colors hover:border-primary/40"><Building2 className="size-5 text-primary" /><span><span className="font-semibold">Need a studio or enterprise license?</span><span className="mt-1 block text-muted-foreground">Request a quote for multiple projects, teams, or custom terms.</span></span></Link></fieldset>

            <label className="flex cursor-pointer items-start gap-3 border-t border-border/60 pt-7 text-sm leading-6 text-muted-foreground"><input type="checkbox" checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} className="mt-1 size-4 accent-primary" /><span>I agree to the AxiomCoreV2 license agreement, terms of service, and privacy policy.</span></label>

            <div className="rounded-xl border border-dashed border-primary/30 bg-primary/[0.04] p-4"><p className="flex items-center gap-2 text-sm font-semibold text-foreground"><CircleHelp className="size-4 text-primary" />Payment provider setup required</p><p className="mt-1 text-sm leading-6 text-muted-foreground">Connect Stripe or Paddle to activate secure payment and automatic license fulfillment.</p></div>
            <Button type="button" disabled className="h-12 w-full gap-2 rounded-xl text-sm"><LockKeyhole className="size-4" />Continue to secure payment</Button>
            {!acceptedTerms ? <p className="text-center text-xs text-muted-foreground">Accept the terms to continue once checkout is connected.</p> : null}
          </form>
        </section>

        <aside className="lg:sticky lg:top-24"><div className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-lg shadow-black/[0.04] backdrop-blur-sm sm:p-7"><p className="text-xs font-semibold tracking-[0.18em] text-primary">ORDER SUMMARY</p><div className="mt-6 flex items-start gap-4"><div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Download className="size-6" /></div><div><h2 className="text-xl font-semibold">AxiomCoreV2</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">Next generation MMO kit for Unreal Engine.</p></div></div><ul className="mt-7 space-y-3 border-y border-border/60 py-6 text-sm text-muted-foreground">{inclusions.map((inclusion) => <li key={inclusion} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{inclusion}</li>)}</ul><div className="space-y-3 pt-6 text-sm"><div className="flex items-center justify-between text-muted-foreground"><span>Commercial license</span><span>$2,000.00</span></div><div className="flex items-center justify-between text-muted-foreground"><span>Tax</span><span>Calculated at checkout</span></div><div className="flex items-center justify-between border-t border-border/60 pt-4 text-base font-semibold text-foreground"><span>Due today</span><span>$2,000.00 + tax</span></div></div></div><div className="mt-4 flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 p-4 text-xs leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />Payment details will be processed by your configured payment provider. Fezex Studio will not store card information.</div></aside>
      </div>
    </div>
  </div>;
}
