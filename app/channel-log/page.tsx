"use client";

import { useState } from "react";
import {
    ArrowUpRight,
    Bug,
    CalendarDays,
    Check,
    Code2,
    GitCommitHorizontal,
    Plus,
    Sparkles,
    Wrench,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    LinkButton,
    PageHero,
    PageSection,
    SectionHeading,
} from "@/components/site/PagePrimitives";

type ChangeType = "Added" | "Improved" | "Fixed" | "Breaking";

type Change = {
    type: ChangeType;
    description: string;
};

type Release = {
    product: string;
    version: string;
    date: string;
    title: string;
    description: string;
    changes: Change[];
};

const products = [
    "All updates",
    "AxiomCore Indie",
    "AxiomCore Pro",
    "Developer Tools",
] as const;

const releases: Release[] = [
    {
        product: "AxiomCore Pro",
        version: "2.4.0",
        date: "December 2, 2026",
        title: "Server performance improvements",
        description:
            "An example release entry demonstrating how Fezex Studio product updates will be presented.",
        changes: [
            {
                type: "Added",
                description: "Example server monitoring capabilities.",
            },
            {
                type: "Improved",
                description: "Example optimizations to zone server processing.",
            },
            {
                type: "Fixed",
                description: "Example improvements to player persistence.",
            },
        ],
    },
    {
        product: "AxiomCore Indie",
        version: "1.8.2",
        date: "November 18, 2026",
        title: "Stability and maintenance update",
        description:
            "An example maintenance release showing how smaller updates and fixes will appear.",
        changes: [
            {
                type: "Fixed",
                description: "Example fixes for player synchronization.",
            },
            {
                type: "Improved",
                description: "Example improvements to zone transitions.",
            },
        ],
    },
    {
        product: "Developer Tools",
        version: "1.2.0",
        date: "November 5, 2026",
        title: "Workflow improvements",
        description:
            "An example developer tools update highlighting new capabilities and workflow improvements.",
        changes: [
            {
                type: "Added",
                description: "Example project configuration options.",
            },
            {
                type: "Improved",
                description: "Example improvements to the developer workflow.",
            },
        ],
    },
];

const changeStyles: Record<
    ChangeType,
    { icon: typeof Plus; className: string }
> = {
    Added: {
        icon: Plus,
        className: "border-emerald-500/20 bg-emerald-500/10 text-emerald-500",
    },
    Improved: {
        icon: Sparkles,
        className: "border-blue-500/20 bg-blue-500/10 text-blue-500",
    },
    Fixed: {
        icon: Bug,
        className: "border-amber-500/20 bg-amber-500/10 text-amber-500",
    },
    Breaking: {
        icon: Wrench,
        className: "border-red-500/20 bg-red-500/10 text-red-500",
    },
};

export default function ChangelogPage() {
    const [activeProduct, setActiveProduct] =
        useState<(typeof products)[number]>("All updates");

    const filteredReleases =
        activeProduct === "All updates"
            ? releases
            : releases.filter(
                (release) => release.product === activeProduct
            );

    return (
        <>
            <PageHero
                eyebrow="CHANGELOG"
                title="Everything that's changing."
                description="Follow the latest releases, improvements, and fixes across Fezex Studio products. Stay up to date with what's new and what's coming next."
            >
                <LinkButton href="/game-kits" secondary>
                    Explore our products
                </LinkButton>
            </PageHero>

            <PageSection>
                <div className="flex flex-col gap-8">
                    <SectionHeading
                        eyebrow="PRODUCT UPDATES"
                        title="What's new at Fezex Studio."
                        description="Explore product releases, follow development progress, and discover what's changed across our software and game technologies."
                    />

                    {/* Product filters */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <GitCommitHorizontal className="size-4" />
                            Filter updates
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {products.map((product) => (
                                <Button
                                    key={product}
                                    size="sm"
                                    variant={
                                        activeProduct === product
                                            ? "default"
                                            : "outline"
                                    }
                                    onClick={() => setActiveProduct(product)}
                                    className="rounded-full"
                                >
                                    {product}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Release history */}
                    <div className="relative">
                        <div className="absolute bottom-0 left-[15px] top-4 hidden w-px bg-border sm:block" />

                        <div className="space-y-8">
                            {filteredReleases.map((release, index) => (
                                <article
                                    key={`${release.product}-${release.version}`}
                                    className="relative sm:pl-12"
                                >
                                    {/* Timeline marker */}
                                    <div className="absolute left-[9px] top-7 hidden size-[13px] rounded-full border-[3px] border-primary bg-background sm:block" />

                                    <Card className="border-border/70 bg-card/70 shadow-sm backdrop-blur-sm">
                                        <CardContent className="p-5 sm:p-7">
                                            {/* Release metadata */}
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge
                                                    variant="outline"
                                                    className="border-primary/20 bg-primary/[0.07] text-primary"
                                                >
                                                    {release.product}
                                                </Badge>

                                                <Badge variant="secondary">
                                                    Version {release.version}
                                                </Badge>

                                                {index === 0 && (
                                                    <Badge className="gap-1">
                                                        <Sparkles className="size-3" />
                                                        Latest release
                                                    </Badge>
                                                )}
                                            </div>

                                            {/* Release title */}
                                            <div className="mt-5">
                                                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                    <CalendarDays className="size-3.5" />
                                                    {release.date}
                                                </div>

                                                <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                                                    {release.title}
                                                </h3>

                                                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                                                    {release.description}
                                                </p>
                                            </div>

                                            {/* Changes */}
                                            <div className="mt-6 space-y-4 border-t border-border/60 pt-5">
                                                {release.changes.map((change, changeIndex) => {
                                                    const style = changeStyles[change.type];
                                                    const ChangeIcon = style.icon;

                                                    return (
                                                        <div
                                                            key={`${change.type}-${changeIndex}`}
                                                            className="flex items-start gap-3"
                                                        >
                                                            <Badge
                                                                variant="outline"
                                                                className={`mt-0.5 shrink-0 gap-1.5 ${style.className}`}
                                                            >
                                                                <ChangeIcon className="size-3" />
                                                                {change.type}
                                                            </Badge>

                                                            <p className="text-sm leading-6 text-muted-foreground">
                                                                {change.description}
                                                            </p>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </article>
                            ))}

                            {/* Empty state */}
                            {filteredReleases.length === 0 && (
                                <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
                                    <Code2 className="mx-auto size-9 text-muted-foreground" />

                                    <h3 className="mt-4 text-lg font-semibold">
                                        No updates available yet.
                                    </h3>

                                    <p className="mt-2 text-sm text-muted-foreground">
                                        There are currently no published updates for this product.
                                        Check back later for new releases.
                                    </p>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="mt-5"
                                        onClick={() => setActiveProduct("All updates")}
                                    >
                                        View all updates
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </PageSection>

            {/* Release information */}
            <PageSection className="border-t border-border/60">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-10">
                    <div className="pointer-events-none absolute -right-24 -top-32 size-72 rounded-full bg-primary/[0.08] blur-[90px]" />

                    <div className="relative max-w-2xl">
                        <Badge
                            variant="outline"
                            className="border-primary/20 bg-primary/[0.07] text-primary"
                        >
                            STAY IN THE LOOP
                        </Badge>

                        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Follow the development of our products.
                        </h2>

                        <p className="mt-3 leading-7 text-muted-foreground">
                            Keep up with new features, improvements, and product releases
                            as Fezex Studio continues to build game development
                            technologies and tools.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <LinkButton href="/game-kits">
                                Explore our products
                            </LinkButton>

                            <LinkButton href="/contact-us" secondary>
                                Get in touch
                            </LinkButton>
                        </div>
                    </div>
                </div>
            </PageSection>
        </>
    );
}