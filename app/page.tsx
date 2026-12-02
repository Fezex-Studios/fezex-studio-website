
"use client";

import { motion, type Variants } from "framer-motion";

import {
    ArrowRight,
    ArrowUpRight,
    Blocks,
    Code2,
    Package,
    Workflow,
    Server,
    Terminal,
    Layers3,
    Puzzle,
    Sparkles,
    Zap,
    Boxes,
    Braces,
    Check,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {ROUTE_PATHS} from "@/lib/routes";

// ─── Animation Variants ──────────────────────────────────────

const container: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const item: Variants = {
    hidden: {
        opacity: 0,
        y: 24,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
            ease: "easeOut",
        },
    },
};

// ─── Product Data ────────────────────────────────────────────

const products = [
    {
        icon: Package,
        category: "GAME DEVELOPMENT",
        title: "Game Kits",
        description:
            "Reusable foundations and ready-to-integrate systems that help developers get their projects moving faster.",
        features: [
            "Reusable game systems",
            "Project foundations",
            "Developer-friendly architecture",
        ],
        href: "/game-kits",
        number: "01",
    },
    {
        icon: Terminal,
        category: "DEVELOPER SOFTWARE",
        title: "Developer Tools",
        description:
            "Purpose-built software designed to simplify workflows and make everyday game development more efficient.",
        features: [
            "Development utilities",
            "Workflow improvements",
            "Practical tooling",
        ],
        href: "/developer-tools",
        number: "02",
    },

    {
        icon: Server,
        category: "HOSTING & INFRASTRUCTURE",
        title: "Services",
        description:
            "Reliable hosting and infrastructure solutions that help game developers deploy, operate, and scale their games.",
        features: [
            "Game server hosting",
            "Backend and cloud infrastructure",
            "Deployment and server management",
        ],
        href: ROUTE_PATHS.SERVICES,
        number: "03",
    },
];

// ─── Engineering Principles ──────────────────────────────────

const principles = [
    {
        icon: Zap,
        title: "Efficiency",
        description:
            "Reduce repetitive development work and spend more time building the actual game.",
    },
    {
        icon: Blocks,
        title: "Modularity",
        description:
            "Build with reusable components and systems designed to fit into larger projects.",
    },
    {
        icon: Braces,
        title: "Developer Focus",
        description:
            "Software should solve real development problems without introducing unnecessary complexity.",
    },
];

// ─── Workflow ────────────────────────────────────────────────

const workflow = [
    {
        number: "01",
        title: "Start with a foundation",
        description:
            "Use a game kit or development tool as a starting point for your project.",
        icon: Package,
    },
    {
        number: "02",
        title: "Integrate your systems",
        description:
            "Bring reusable components and tools into your existing development workflow.",
        icon: Puzzle,
    },
    {
        number: "03",
        title: "Focus on building",
        description:
            "Spend less time recreating common infrastructure and more time creating your game.",
        icon: Code2,
    },
];

// ─── Main Page ───────────────────────────────────────────────

export default function MainPage() {
    return (
        <main className="relative isolate overflow-hidden bg-background text-foreground">
            {/* Background Effects */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/[0.09] blur-[140px]" />

                <div className="absolute right-[-200px] top-[650px] h-[450px] w-[450px] rounded-full bg-primary/[0.05] blur-[120px]" />

                <div className="absolute left-[-200px] top-[1400px] h-[450px] w-[450px] rounded-full bg-primary/[0.04] blur-[120px]" />

                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.13)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.13)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
            </div>

            {/* ─── HERO ─────────────────────────────────────── */}

            <section className="relative flex min-h-[calc(100vh-68px)] flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:px-6 lg:pt-32">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Badge
                        variant="outline"
                        className="mb-8 gap-2 rounded-full border-primary/20 bg-primary/[0.07] px-4 py-2 text-xs font-semibold tracking-wide text-primary"
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        SOFTWARE BUILT FOR GAME DEVELOPERS
                    </Badge>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.1 }}
                    className="mx-auto max-w-5xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl"
                >
                    Build better games.
                    <span className="mt-2 block bg-gradient-to-r from-primary via-primary/80 to-primary/50 bg-clip-text text-transparent">
                        Start with better tools.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
                >
                    Fezex Studio builds game kits, developer tools, and
                    hosting solutions that help developers build, deploy,
                    and operate their games.
                    Better tools. Stronger infrastructure. More time to create.
                </motion.p>

                {/* Hero Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
                >
                    <Link
                        href="/game-kits"
                        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/25"
                    >
                        Explore our products

                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                        href="/contact-us"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-7 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted/50"
                    >
                        Talk to our team

                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </motion.div>

                {/* Hero Visual */}
                <motion.div
                    initial={{ opacity: 0, y: 35, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.55 }}
                    className="relative mx-auto mt-20 w-full max-w-5xl"
                >
                    <div className="absolute inset-0 -z-10 rounded-[2rem] bg-primary/[0.08] blur-[80px]" />

                    <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/80 text-left shadow-2xl shadow-black/[0.08] backdrop-blur-xl">
                        {/* Window Header */}
                        <div className="flex items-center justify-between border-b border-border/70 bg-muted/30 px-5 py-4">
                            <div className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Code2 className="h-3.5 w-3.5" />
                                Fezex Development
                            </div>

                            <div className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                Engineering
                            </div>
                        </div>

                        {/* Window Content */}
                        <div className="grid min-h-[290px] md:grid-cols-[220px_1fr]">
                            {/* Sidebar */}
                            <div className="hidden border-r border-border/60 bg-muted/10 p-5 md:block">
                                <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                                    Workspace
                                </p>

                                <div className="space-y-2">
                                    {[
                                        {
                                            icon: Layers3,
                                            label: "Game Kits",
                                            active: true,
                                        },
                                        {
                                            icon: Terminal,
                                            label: "Developer Tools",
                                        },
                                        {
                                            icon: Server,
                                            label: "Services",
                                        },
                                        {
                                            icon: Boxes,
                                            label: "Components",
                                        },
                                    ].map((entry) => {
                                        const Icon = entry.icon;

                                        return (
                                            <div
                                                key={entry.label}
                                                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs ${
                                                    entry.active
                                                        ? "bg-primary/10 font-semibold text-primary"
                                                        : "text-muted-foreground"
                                                }`}
                                            >
                                                <Icon className="h-4 w-4" />
                                                {entry.label}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Main Workspace */}
                            <div className="p-5 sm:p-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            DEVELOPMENT WORKSPACE
                                        </p>

                                        <h3 className="mt-2 text-xl font-semibold tracking-tight">
                                            Build with a better foundation.
                                        </h3>
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                                        <Code2 className="h-5 w-5 text-primary" />
                                    </div>
                                </div>

                                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                                    {[
                                        {
                                            icon: Package,
                                            title: "Game Kits",
                                            subtitle: "Project foundations",
                                        },
                                        {
                                            icon: Terminal,
                                            title: "Developer Tools",
                                            subtitle: "Development utilities",
                                        },
                                        {
                                            icon: Server,
                                            title: "Services",
                                            subtitle: "Hosting & infrastructure",
                                        },
                                    ].map((entry, index) => {
                                        const Icon = entry.icon;

                                        return (
                                            <motion.div
                                                key={entry.title}
                                                initial={{
                                                    opacity: 0,
                                                    y: 15,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                transition={{
                                                    delay: 0.8 + index * 0.12,
                                                }}
                                                className="rounded-xl border border-border/70 bg-background/70 p-4 transition-colors hover:border-primary/30"
                                            >
                                                <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                                                    <Icon className="h-4 w-4 text-primary" />
                                                </div>

                                                <p className="text-sm font-semibold">
                                                    {entry.title}
                                                </p>

                                                <p className="mt-1 text-[11px] text-muted-foreground">
                                                    {entry.subtitle}
                                                </p>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/60 bg-muted/20 px-4 py-3">
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Check className="h-3.5 w-3.5 text-primary" />
                                        Designed for developer workflows
                                    </div>

                                    <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                        FEZEX STUDIO
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="mt-4 text-center text-xs text-muted-foreground/60">
                        Tools, technology, and infrastructure for the people who build games.
                    </p>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <div className="flex h-10 w-6 justify-center rounded-full border border-border/80 pt-2">
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                            }}
                            className="h-1.5 w-1 rounded-full bg-primary"
                        />
                    </div>
                </motion.div>
            </section>

            {/* ─── PRODUCTS ──────────────────────────────────── */}

            <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div>
                        <Badge
                            variant="outline"
                            className="mb-5 border-primary/20 bg-primary/[0.07] text-primary"
                        >
                            What We Offer
                        </Badge>

                        <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
                            Everything to build
                            <span className="block text-muted-foreground">
                                and run better games.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                        From ready-to-integrate game foundations and practical
                        developer software to hosting and infrastructure, we
                        provide solutions that support the entire development journey.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
                >
                    {products.map((product) => {
                        const Icon = product.icon;

                        return (
                            <motion.div
                                key={product.title}
                                variants={item}
                                whileHover={{ y: -7 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 280,
                                    damping: 22,
                                }}
                            >
                                <Card className="group relative h-full overflow-hidden border-border/70 bg-card/70 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/[0.05]">
                                    <div className="absolute right-5 top-5 text-4xl font-bold tracking-tighter text-muted-foreground/[0.07]">
                                        {product.number}
                                    </div>

                                    <CardContent className="relative flex h-full flex-col p-7">
                                        <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                                            <Icon className="h-5 w-5 text-primary" />
                                        </div>

                                        <p className="mb-3 text-[10px] font-bold tracking-[0.16em] text-primary">
                                            {product.category}
                                        </p>

                                        <h3 className="text-xl font-semibold tracking-tight">
                                            {product.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                            {product.description}
                                        </p>

                                        <div className="mt-6 space-y-3 border-t border-border/60 pt-5">
                                            {product.features.map((feature) => (
                                                <div
                                                    key={feature}
                                                    className="flex items-center gap-2 text-xs text-muted-foreground"
                                                >
                                                    <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-auto pt-8">
                                            <Link
                                                href={product.href}
                                                className="group/link inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary"
                                            >
                                                Explore {product.title}

                                                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </section>

            {/* ─── ENGINEERING PRINCIPLES ────────────────────── */}

            <section className="relative border-y border-border/60 bg-muted/[0.15] px-4 py-24 sm:px-6 lg:py-28">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Badge
                                variant="outline"
                                className="mb-5 border-primary/20 bg-primary/[0.07] text-primary"
                            >
                                Our Approach
                            </Badge>

                            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                                Good engineering
                                <span className="block text-muted-foreground">
                                    makes better tools.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-lg text-sm leading-8 text-muted-foreground sm:text-base">
                                We believe developers should spend their time
                                solving interesting problems and creating
                                great experiences, not constantly rebuilding
                                the same foundations.
                            </p>

                            <Link
                                href="/about"
                                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                            >
                                Learn about Fezex Studio

                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </motion.div>

                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {principles.map((principle, index) => {
                                const Icon = principle.icon;

                                return (
                                    <motion.div
                                        key={principle.title}
                                        variants={item}
                                        className="group flex gap-5 rounded-xl border border-border/70 bg-card/70 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-card sm:p-6"
                                    >
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
                                            <Icon className="h-5 w-5 text-primary" />
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-3">
                                                <h3 className="font-semibold">
                                                    {principle.title}
                                                </h3>

                                                <span className="text-[10px] font-medium text-muted-foreground">
                                                    0{index + 1}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                                {principle.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ─── WORKFLOW ──────────────────────────────────── */}

            <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <Badge
                        variant="outline"
                        className="mb-5 border-primary/20 bg-primary/[0.07] text-primary"
                    >
                        The Workflow
                    </Badge>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                        From foundation
                        <span className="block text-muted-foreground">
                            to creation.
                        </span>
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
                        A simpler approach to building games with reusable
                        tools and software foundations.
                    </p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="relative grid gap-8 md:grid-cols-3"
                >
                    {/* Connector */}
                    <div className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-border md:block" />

                    {workflow.map((step) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.number}
                                variants={item}
                                className="relative text-center"
                            >
                                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-background shadow-lg shadow-primary/[0.05]">
                                    <Icon className="h-6 w-6 text-primary" />
                                </div>

                                <p className="mt-6 text-xs font-bold tracking-[0.18em] text-primary">
                                    STEP {step.number}
                                </p>

                                <h3 className="mt-3 text-lg font-semibold">
                                    {step.title}
                                </h3>

                                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-muted-foreground">
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </section>

            {/* ─── FINAL CTA ─────────────────────────────────── */}

            <section className="relative px-4 pb-24 sm:px-6 lg:pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border/70 bg-card"
                >
                    {/* Background */}
                    <div className="pointer-events-none absolute inset-0">
                        <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-primary/[0.12] blur-[100px]" />
                        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-primary/[0.07] blur-[100px]" />
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.13)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.13)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30" />
                    </div>

                    <div className="relative px-6 py-16 text-center sm:px-12 sm:py-20">
                        <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
                            <Sparkles className="h-6 w-6 text-primary" />
                        </div>

                        <Badge
                            variant="outline"
                            className="mb-6 border-primary/20 bg-primary/[0.07] text-primary"
                        >
                            BUILD SOMETHING BETTER
                        </Badge>

                        <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
                            Your next project deserves
                            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                                a better foundation.
                            </span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                            Explore our game kits, discover developer tools,
                            and find hosting and infrastructure services to
                            support your next game development project.
                        </p>

                        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href="/game-kits"
                                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/25"
                            >
                                Explore Game Kits

                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                href="/contact-us"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/70 px-7 py-3.5 text-sm font-semibold transition-all hover:border-primary/40 hover:bg-muted/50"
                            >
                                Contact Fezex Studio

                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>
        </main>
    );
}