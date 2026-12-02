

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

import {
    ArrowUpRight,
    ArrowUp,
    Code2,
    Mail,
    Package,
    Server,
    Sparkles,
} from "lucide-react";

import { footerSections } from "@/mock-data/footerData";
import { socialLinks } from "@/mock-data/footerSocialData";

const capabilities = [
    {
        icon: Package,
        title: "Game Kits",
        description: "Ready-to-use foundations",
    },
    {
        icon: Code2,
        title: "Developer Tools",
        description: "Tools built for creators",
    },
    {
        icon: Server,
        title: "Services",
        description: "Game hosting & infrastructure",
    },
];

const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 },
};

export default function Footer() {
    const ref = useRef(null);

    const isInView = useInView(ref, {
        once: true,
        margin: "-80px",
    });

    const year = 2026;

    return (
        <motion.footer
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="relative isolate mt-auto overflow-hidden border-t border-border/60 bg-background"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[120px]" />
                <div className="absolute -bottom-48 -left-32 h-80 w-80 rounded-full bg-primary/[0.04] blur-[100px]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.12)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.12)_1px,transparent_1px)] bg-[size:64px_64px] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
            </div>

            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">

                {/* Brand and CTA */}
                <motion.div
                    variants={itemVariants}
                    className="relative mb-16 overflow-hidden rounded-2xl border border-border/70 bg-card/50 p-6 shadow-sm backdrop-blur-sm sm:p-10"
                >
                    <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-primary/[0.08] blur-[80px]" />

                    <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">

                        {/* Brand */}
                        <div className="space-y-6">
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                                    <Code2 className="h-5 w-5 text-primary" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold tracking-tight">
                                        Fezex Studio
                                    </h2>
                                    <p className="text-xs tracking-wide text-muted-foreground">
                                        GAME TECHNOLOGY & INFRASTRUCTURE
                                    </p>
                                </div>

                                <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                                    <Sparkles className="h-3 w-3" />
                                    Built for developers
                                </span>
                            </div>

                            <div className="max-w-2xl space-y-3">
                                <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                    Build better games.
                                    <span className="block text-muted-foreground">
                                        We help power what runs them.
                                    </span>
                                </h3>

                                <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                                    We build game kits and developer tools, and provide hosting
                                    and infrastructure services that help developers
                                    build, deploy, and operate their games.
                                </p>
                            </div>

                            {/* Capabilities */}
                            <div className="flex flex-wrap gap-x-6 gap-y-4 pt-2">
                                {capabilities.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="flex items-center gap-2.5"
                                        >
                                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/80">
                                                <Icon className="h-4 w-4 text-primary" />
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold sm:text-sm">
                                                    {item.title}
                                                </p>
                                                <p className="text-[11px] text-muted-foreground">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Call to action */}
                        <div className="relative flex flex-col justify-center rounded-xl border border-border/60 bg-background/70 p-6 sm:p-7">
                            <span className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                                Let&apos;s build something
                            </span>

                            <h3 className="text-2xl font-semibold tracking-tight">
                                Have a project in mind?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                Get in touch and let&apos;s talk about what you&apos;re building.
                            </p>

                            <Link
                                href="/contact-us"
                                className="group mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:gap-3 hover:opacity-90"
                            >
                                Contact our team
                                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* Navigation */}
                <motion.div
                    variants={itemVariants}
                    className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-border/60 pb-14 sm:grid-cols-3 lg:grid-cols-6"
                >
                    {Object.entries(footerSections).map(([key, section]) => (
                        <div key={key}>
                            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-foreground">
                                {section.title}
                            </h3>

                            <ul className="space-y-3.5">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                                        >
                                            <span>{link.name}</span>

                                            {link.badge && (
                                                <span className="rounded-full border border-primary/20 bg-primary/5 px-1.5 py-0.5 text-[9px] font-semibold text-primary">
                                                    {link.badge}
                                                </span>
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-foreground">
                            Contact
                        </h3>

                        <p className="mb-4 text-sm leading-6 text-muted-foreground">
                            Questions, collaborations, or just want to say hello?
                        </p>

                        <a
                            href="mailto:hello@fezexstudio.com"
                            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                        >
                            <Mail className="h-4 w-4 text-primary" />
                            <span>Get in touch</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </div>
                </motion.div>

                {/* Bottom bar */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-center sm:justify-between"
                >
                    {/* Copyright */}
                    <div className="space-y-1.5 text-center sm:text-left">
                        <p className="text-sm font-medium">
                            © {year} Fezex Studio.
                            <span className="ml-1 font-normal text-muted-foreground">
                                All rights reserved.
                            </span>
                        </p>

                        <p className="text-xs text-muted-foreground">
                            Game technology, tools, and infrastructure for developers.
                        </p>
                    </div>

                    {/* Social links */}
                    <div className="flex items-center justify-center gap-2">
                        {socialLinks.map(({ href, Icon, label, color }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                title={label}
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-card/50 text-muted-foreground transition-colors duration-200 hover:text-foreground ${color}`}
                            >
                                <Icon size={17} />
                            </motion.a>
                        ))}
                    </div>

                    {/* Back to top */}
                    <motion.button
                        type="button"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                            })
                        }
                        className="group inline-flex items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Back to top
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-card/50 transition-colors group-hover:border-primary/40 group-hover:text-primary">
                            <ArrowUp className="h-4 w-4" />
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </motion.footer>
    );
}
