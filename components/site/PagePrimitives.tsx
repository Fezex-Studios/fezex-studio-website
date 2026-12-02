import Link from "next/link";
import type React from "react";
import {ArrowUpRight, LucideIcon} from "lucide-react";
import { ArrowRight, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 px-5 py-20 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-16rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-primary/[0.09] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.13)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.13)_1px,transparent_1px)] bg-[size:64px_64px] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <Badge variant="outline" className="border-primary/20 bg-primary/[0.07] px-3 py-1 text-primary">
          {eyebrow}
        </Badge>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{description}</p>
        {children ? <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description }: Omit<PageHeroProps, "children">) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-4 leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

export function FeatureCard({icon: Icon, title, description, items, href,}: { icon: LucideIcon; title: string; description: string; items?: string[]; href?: string;
}) {
    return (
        <Card className="border border-border/70 bg-card/70 shadow-sm backdrop-blur-sm">
            <CardContent className="pt-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                    {description}
                </p>
                {items?.length ? (
                    <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                        {items.map((item) => (
                            <li key={item} className="flex gap-2">
                                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                                {item}
                            </li>
                        ))}
                    </ul>
                ) : null}
                {href && (
                    <Link
                        href={href}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                    >
                        Explore
                        <ArrowUpRight className="size-4" />
                    </Link>
                )}
            </CardContent>
        </Card>
    );
}

export function LinkButton({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return (
    <Link href={href} className={secondary ? "inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-muted" : "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"}>
      {children}<ArrowRight className="size-4" />
    </Link>
  );
}

export function PageSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 ${className}`}>{children}</section>;
}
