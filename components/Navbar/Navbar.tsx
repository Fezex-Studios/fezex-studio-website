
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

import {
    Menu,
    X,
    Code2,
    ArrowUpRight,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ROUTE_PATHS } from "@/lib/routes";
import { primaryNav } from "@/mock-data/primaryNavData";

import { NavLink } from "./navLink";
import NavbarFooter from "./footer";

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const pathname = usePathname();
    const navbarRef = useRef<HTMLDivElement>(null);

    // Update navbar appearance on scroll
    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 8);
                    ticking = false;
                });

                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });

        onScroll();

        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, []);



    // Prevent background scrolling while the mobile menu is open
    useEffect(() => {
        if (!mobileOpen) return;

        const scrollY = window.scrollY;
        const previousOverflow = document.body.style.overflow;
        const previousPosition = document.body.style.position;
        const previousWidth = document.body.style.width;
        const previousTop = document.body.style.top;

        document.body.style.overflow = "hidden";
        document.body.style.position = "fixed";
        document.body.style.width = "100%";
        document.body.style.top = `-${scrollY}px`;

        return () => {
            document.body.style.overflow = previousOverflow;
            document.body.style.position = previousPosition;
            document.body.style.width = previousWidth;
            document.body.style.top = previousTop;

            window.scrollTo(0, scrollY);
        };
    }, [mobileOpen]);

    // Close the mobile menu when clicking outside or pressing Escape
    useEffect(() => {
        if (!mobileOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target as Node)
            ) {
                setMobileOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMobileOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [mobileOpen]);

    return (
        <>
            <div ref={navbarRef}>
                <header
                    className={cn(
                        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                        scrolled
                            ? "border-b border-border/60 bg-background/85 shadow-sm shadow-black/[0.03] backdrop-blur-xl"
                            : "border-b border-transparent bg-background"
                    )}
                >
                    {/* Main Navbar */}
                    <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
                        {/* Brand */}
                        <Link
                            href={ROUTE_PATHS.COMPANY.HOME}
                            className="group flex shrink-0 items-center gap-3"
                            aria-label="Fezex Studio home"
                        >
                            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/15">
                                <div className="absolute inset-0 rounded-xl bg-primary/10 opacity-0 blur-md transition-opacity group-hover:opacity-100" />

                                <Code2 className="relative h-[19px] w-[19px] text-primary" />
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-[15px] font-bold leading-none tracking-tight">
                                    Fezex Studio
                                </span>

                                <span className="text-[10px] font-medium tracking-wide text-muted-foreground">
                                    SOFTWARE ENGINEERING
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav
                            aria-label="Main navigation"
                            className="hidden flex-1 items-center justify-center gap-1 lg:flex"
                        >
                            {primaryNav.map((item) => (
                                <NavLink
                                    key={item.path}
                                    item={item}
                                    currentPath={pathname}
                                />
                            ))}
                        </nav>

                        {/* Right Controls */}
                        <div className="ml-auto flex shrink-0 items-center gap-3">
                            {/* Desktop Contact CTA */}
                            <Link
                                href="/contact-us"
                                className="group hidden items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/25 sm:inline-flex"
                            >
                                Let&apos;s Talk

                                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>

                            {/* Mobile Menu Button */}
                            <button
                                type="button"
                                aria-label={
                                    mobileOpen
                                        ? "Close navigation menu"
                                        : "Open navigation menu"
                                }
                                aria-expanded={mobileOpen}
                                aria-controls="mobile-navigation"
                                onClick={() =>
                                    setMobileOpen((previous) => !previous)
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-background transition-colors hover:bg-muted lg:hidden"
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    {mobileOpen ? (
                                        <motion.span
                                            key="close"
                                            initial={{
                                                rotate: -45,
                                                opacity: 0,
                                            }}
                                            animate={{
                                                rotate: 0,
                                                opacity: 1,
                                            }}
                                            exit={{
                                                rotate: 45,
                                                opacity: 0,
                                            }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            <X className="h-[19px] w-[19px]" />
                                        </motion.span>
                                    ) : (
                                        <motion.span
                                            key="menu"
                                            initial={{
                                                rotate: 45,
                                                opacity: 0,
                                            }}
                                            animate={{
                                                rotate: 0,
                                                opacity: 1,
                                            }}
                                            exit={{
                                                rotate: -45,
                                                opacity: 0,
                                            }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            <Menu className="h-[19px] w-[19px]" />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    <AnimatePresence>
                        {mobileOpen && (
                            <>
                                {/* Backdrop */}
                                <motion.button
                                    type="button"
                                    aria-label="Close navigation menu"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    onClick={() => setMobileOpen(false)}
                                    className="fixed inset-x-0 bottom-0 top-[68px] z-40 bg-background/60 backdrop-blur-sm lg:hidden"
                                />

                                {/* Menu Panel */}
                                <motion.div
                                    id="mobile-navigation"
                                    initial={{
                                        opacity: 0,
                                        y: -10,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: -10,
                                    }}
                                    transition={{
                                        duration: 0.2,
                                        ease: "easeOut",
                                    }}
                                    className="absolute inset-x-0 top-full z-50 border-b border-border/60 bg-background shadow-xl shadow-black/[0.05] lg:hidden"
                                >
                                    <div className="mx-auto max-w-7xl px-4 pb-6 pt-5 sm:px-6">
                                        {/* Navigation Label */}
                                        <div className="mb-3 flex items-center justify-between px-3">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                                                Navigation
                                            </span>

                                            <span className="text-[10px] font-medium text-muted-foreground/60">
                                                FEZEX STUDIO
                                            </span>
                                        </div>

                                        {/* Navigation Links */}
                                        <nav
                                            aria-label="Mobile navigation"
                                            className="space-y-1"
                                        >
                                            {primaryNav.map((item) => (
                                                <NavLink
                                                    key={item.path}
                                                    item={item}
                                                    currentPath={pathname}
                                                    onClick={() =>
                                                        setMobileOpen(false)
                                                    }
                                                    mobile
                                                />
                                            ))}
                                        </nav>

                                        {/* Mobile CTA */}
                                        <div className="mt-5 border-t border-border/60 pt-5">
                                            <Link
                                                href="/contact-us"
                                                onClick={() =>
                                                    setMobileOpen(false)
                                                }
                                                className="group flex w-full items-center justify-between rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
                                            >
                                                <span>
                                                    Let&apos;s talk about your project
                                                </span>

                                                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </Link>
                                        </div>

                                        {/* Mobile Footer */}
                                        <div className="mt-5">
                                            <NavbarFooter />
                                        </div>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </header>

                {/* Navbar Height Spacer */}
                <div className="h-[68px]" />
            </div>
        </>
    );
};

export default Navbar;
