
"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import {
    Menu,
    X,
    LogOut,
    UserCircle,
    LayoutDashboard,
    Code2,
    ArrowUpRight,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

import { ROUTE_PATHS } from "@/lib/routes";
import { NavLink } from "@/components/Navbar/navLink";
import { UserDropdown } from "@/components/Navbar/userDropDown";
import { primaryNav } from "@/mock-data/primaryNavData";
import { authClient } from "@/lib/auth-client";

// ─── Auth Hook ───────────────────────────────────────────────────────────────

const useAuth = () => {
    const { data: session, isPending: loading } = authClient.useSession();
    const router = useRouter();

    const isAuthenticated = !!session?.user;
    const username = session?.user?.name || session?.user?.email || null;

    const logout = async () => {
        await authClient.signOut();
        window.dispatchEvent(new Event("auth:signout"));
        router.push(ROUTE_PATHS.HOME);
    };

    return { isAuthenticated, username, logout, loading };
};

// ─── Navbar ──────────────────────────────────────────────────────────────────

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const pathname = usePathname();
    const { isAuthenticated, username, logout, loading } = useAuth();

    const navbarRef = useRef<HTMLDivElement>(null);

    // ─── Scroll Shadow ───────────────────────────────────────────────────────

    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 8);
                    ticking = false;
                });

                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // ─── Close Mobile Menu On Route Change ───────────────────────────────────

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    // ─── Body Scroll Lock ────────────────────────────────────────────────────

    useEffect(() => {
        if (!mobileOpen) return;

        const scrollY = window.scrollY;

        document.body.style.overflow = "hidden";
        document.body.style.position = "fixed";
        document.body.style.width = "100%";
        document.body.style.top = `-${scrollY}px`;

        return () => {
            const top = document.body.style.top;

            document.body.style.overflow = "";
            document.body.style.position = "";
            document.body.style.width = "";
            document.body.style.top = "";

            if (top) {
                window.scrollTo(0, Math.abs(parseInt(top, 10)));
            }
        };
    }, [mobileOpen]);

    // ─── Click Outside To Close ──────────────────────────────────────────────

    useEffect(() => {
        if (!mobileOpen) return;

        const handler = (event: MouseEvent) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target as Node)
            ) {
                setMobileOpen(false);
            }
        };

        document.addEventListener("mousedown", handler);

        return () => document.removeEventListener("mousedown", handler);
    }, [mobileOpen]);

    // ─── Escape To Close ─────────────────────────────────────────────────────

    useEffect(() => {
        if (!mobileOpen) return;

        const handler = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMobileOpen(false);
            }
        };

        document.addEventListener("keydown", handler);

        return () => document.removeEventListener("keydown", handler);
    }, [mobileOpen]);

    // ─── Account Navigation ──────────────────────────────────────────────────

    const accountLinks = [
        {
            path: ROUTE_PATHS.ACCOUNT.DASHBOARD,
            label: "Dashboard",
            icon: LayoutDashboard,
        },
    ];

    // ─── Render ──────────────────────────────────────────────────────────────

    return (
        <div ref={navbarRef}>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 border-b transition-all duration-200",
                    scrolled
                        ? "bg-background/95 backdrop-blur-md border-border/50 shadow-sm shadow-black/[0.04]"
                        : "bg-background border-transparent"
                )}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">

                    {/* ─── Brand ─────────────────────────────────────────── */}

                    <Link
                        href={ROUTE_PATHS.HOME}
                        aria-label="Fezex Studio Home"
                        className="group mr-2 flex shrink-0 items-center gap-2.5"
                    >
                        <div className="flex size-9 items-center justify-center rounded-[10px] bg-primary text-primary-foreground shadow-sm shadow-primary/25 transition-transform group-hover:scale-105">
                            <Code2 size={19} strokeWidth={2.2} />
                        </div>

                        <div className="flex flex-col leading-none">
                            <span className="text-[15px] font-semibold tracking-tight">
                                Fezex Studio
                            </span>

                            <span className="mt-1 text-[9px] font-medium tracking-[0.12em] text-muted-foreground">
                                SOFTWARE ENGINEERING
                            </span>
                        </div>
                    </Link>

                    {/* ─── Desktop Navigation ────────────────────────────── */}

                    <nav
                        aria-label="Main navigation"
                        className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
                    >
                        {primaryNav.map((item) => (
                            <NavLink
                                key={item.path}
                                item={item}
                                currentPath={pathname}
                            />
                        ))}
                    </nav>

                    {/* ─── Right Controls ────────────────────────────────── */}

                    <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">

                        {/* Authentication */}

                        {!loading && (
                            isAuthenticated ? (
                                <div className="hidden items-center lg:flex">
                                    <UserDropdown
                                        username={username ?? "User"}
                                        logout={logout}
                                    />
                                </div>
                            ) : (
                                <div className="hidden items-center gap-1.5 lg:flex">
                                    <Link
                                        href={ROUTE_PATHS.AUTH?.SIGN_IN || "/signin"}
                                        className="rounded-lg px-3.5 py-2 text-[13px] font-medium text-foreground/70 transition-colors hover:bg-muted/60 hover:text-foreground"
                                    >
                                        Sign in
                                    </Link>

                                    <Link
                                        href={ROUTE_PATHS.AUTH?.SIGN_UP || "/signup"}
                                        className="rounded-lg bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                                    >
                                        Get started
                                    </Link>
                                </div>
                            )
                        )}

                        {/* Let's Talk */}

                        <Link
                            href="/contact-us"
                            className="hidden items-center gap-2 rounded-lg border border-border/60 px-3.5 py-2 text-[13px] font-semibold transition-colors hover:bg-muted/60 sm:inline-flex"
                        >
                            Let&#39;s Talk
                            <ArrowUpRight size={14} />
                        </Link>

                        {/* Mobile Toggle */}

                        <button
                            type="button"
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setMobileOpen((prev) => !prev)}
                            className="flex size-9 items-center justify-center rounded-lg border border-border/50 transition-colors hover:bg-muted/60 lg:hidden"
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                {mobileOpen ? (
                                    <motion.span
                                        key="close"
                                        initial={{ rotate: -45, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 45, opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <X size={18} />
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="menu"
                                        initial={{ rotate: 45, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -45, opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <Menu size={18} />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>

                {/* ─── Mobile Navigation ────────────────────────────────── */}

                <AnimatePresence>
                    {mobileOpen && (
                        <>
                            {/* Backdrop */}

                            <motion.div
                                key="backdrop"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="fixed inset-0 top-16 bg-background/70 backdrop-blur-sm lg:hidden"
                                onClick={() => setMobileOpen(false)}
                            />

                            {/* Menu Panel */}

                            <motion.div
                                id="mobile-navigation"
                                key="panel"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{
                                    duration: 0.18,
                                    ease: "easeOut",
                                }}
                                className="absolute inset-x-0 top-full z-40 border-b border-border/50 bg-background px-4 pb-6 pt-4 shadow-lg lg:hidden"
                            >
                                {/* Primary Navigation */}

                                <div className="mb-4">
                                    <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                                        Navigation
                                    </p>

                                    <nav
                                        aria-label="Mobile navigation"
                                        className="space-y-0.5"
                                    >
                                        {primaryNav.map((item) => (
                                            <NavLink
                                                key={item.path}
                                                item={item}
                                                currentPath={pathname}
                                                onClick={() => setMobileOpen(false)}
                                                mobile
                                            />
                                        ))}
                                    </nav>
                                </div>

                                {/* Account Section */}

                                {!loading && (
                                    <>
                                        <div className="mb-4 h-px bg-border/40" />

                                        {isAuthenticated ? (
                                            <div>
                                                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                                                    Your Account
                                                </p>

                                                <div className="space-y-0.5">
                                                    {accountLinks.map((item) => {
                                                        const Icon = item.icon;

                                                        return (
                                                            <Link
                                                                key={item.path}
                                                                href={item.path}
                                                                onClick={() => setMobileOpen(false)}
                                                                className={cn(
                                                                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted/60",
                                                                    pathname === item.path
                                                                        ? "bg-muted text-foreground"
                                                                        : "text-foreground/70"
                                                                )}
                                                            >
                                                                <Icon
                                                                    size={16}
                                                                    className="shrink-0"
                                                                />

                                                                {item.label}
                                                            </Link>
                                                        );
                                                    })}

                                                    <button
                                                        type="button"
                                                        onClick={async () => {
                                                            setMobileOpen(false);
                                                            await logout();
                                                        }}
                                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/8"
                                                    >
                                                        <LogOut
                                                            size={16}
                                                            className="shrink-0"
                                                        />

                                                        Sign out
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex gap-2.5">
                                                <Link
                                                    href={ROUTE_PATHS.AUTH?.SIGN_IN || "/signin"}
                                                    onClick={() => setMobileOpen(false)}
                                                    className="flex-1 rounded-xl border border-border/60 py-2.5 text-center text-[13px] font-medium transition-colors hover:bg-muted/50"
                                                >
                                                    Sign in
                                                </Link>

                                                <Link
                                                    href={ROUTE_PATHS.AUTH?.SIGN_UP || "/signup"}
                                                    onClick={() => setMobileOpen(false)}
                                                    className="flex-1 rounded-xl bg-primary py-2.5 text-center text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                                                >
                                                    Get started
                                                </Link>
                                            </div>
                                        )}
                                    </>
                                )}

                                {/* Let's Talk */}

                                <div className="mt-4 border-t border-border/40 pt-4">
                                    <Link
                                        href="/contact-us"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                                    >
                                        Let&#39;s Talk
                                        <ArrowUpRight size={16} />
                                    </Link>
                                </div>

                                {/* Copyright */}

                                <p className="mt-5 text-center text-[11px] text-muted-foreground">
                                    © {new Date().getFullYear()} Fezex Studio.
                                    All rights reserved.
                                </p>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </header>

            {/* Navbar Height Spacer */}

            <div className="h-16" />
        </div>
    );
};

export default Navbar;
