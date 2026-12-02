
import Link from "next/link";
import {
    ArrowRight,
    Bell,
    Download,
    KeyRound,
    LifeBuoy,
    Newspaper,
    Package,
} from "lucide-react";

const quickActions = [
    {
        title: "My Licenses",
        description: "View your product licenses and activation details.",
        href: "/account/licenses",
        icon: KeyRound,
    },
    {
        title: "Downloads",
        description: "Access available product downloads and versions.",
        href: "/account/downloads",
        icon: Download,
    },
    {
        title: "Product Updates",
        description: "Stay informed about product releases and improvements.",
        href: "/account/downloads",
        icon: Package,
    },
    {
        title: "Customer Support",
        description: "Get help with your Fezex Studio products.",
        href: "/contact-us",
        icon: LifeBuoy,
    },
];

export default function DashboardPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">

                {/* Header */}
                <section className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                        Fezex Studio / Account
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Dashboard
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Manage your products, licenses, downloads, and support.
                    </p>
                </section>

                {/* Welcome */}
                <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8">
                    <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-primary/5 blur-3xl" />

                    <div className="relative max-w-2xl space-y-3">
                        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Customer Portal
                        </span>

                        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            Welcome to Fezex Studio.
                        </h2>

                        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
                            Your central hub for managing your Fezex Studio
                            products and accessing the resources you need
                            throughout your development journey.
                        </p>

                        <Link
                            href="/contact-us"
                            className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                        >
                            Contact our team
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>

                {/* Quick Access */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">
                            Quick Access
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            Access the tools and resources associated with your account.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {quickActions.map((action) => {
                            const Icon = action.icon;

                            return (
                                <Link
                                    key={action.title}
                                    href={action.href}
                                    className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-muted/30"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Icon size={20} />
                                        </div>

                                        <ArrowRight
                                            size={17}
                                            className="text-muted-foreground transition-transform group-hover:translate-x-1"
                                        />
                                    </div>

                                    <div className="mt-6 space-y-1">
                                        <h3 className="font-semibold">
                                            {action.title}
                                        </h3>

                                        <p className="text-xs leading-5 text-muted-foreground">
                                            {action.description}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Updates and Notifications */}
                <section className="grid gap-6 lg:grid-cols-2">

                    {/* Product Updates */}
                    <div className="rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center gap-2">
                            <Newspaper size={18} className="text-primary" />
                            <h2 className="font-semibold">Product Updates</h2>
                        </div>

                        <div className="mt-5 flex min-h-36 flex-col items-center justify-center text-center">
                            <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
                                <Package size={19} className="text-muted-foreground" />
                            </div>

                            <p className="text-sm font-medium">
                                No product updates yet
                            </p>

                            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                                Release announcements and product improvements
                                will appear here.
                            </p>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center gap-2">
                            <Bell size={18} className="text-primary" />
                            <h2 className="font-semibold">Notifications</h2>
                        </div>

                        <div className="mt-5 flex min-h-36 flex-col items-center justify-center text-center">
                            <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
                                <Bell size={19} className="text-muted-foreground" />
                            </div>

                            <p className="text-sm font-medium">
                                You're all caught up
                            </p>

                            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                                Important account and product notifications
                                will appear here.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
