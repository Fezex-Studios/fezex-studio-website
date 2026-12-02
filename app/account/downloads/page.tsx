
import Link from "next/link";
import {
    ArrowDownToLine,
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Package,
    RefreshCw,
} from "lucide-react";

export default function DownloadsPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">

                {/* Header */}
                <section className="space-y-3">
                    <Link
                        href="/account/dashboard"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft size={15} />
                        Back to Dashboard
                    </Link>

                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            Fezex Studio / Account / Downloads
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Downloads
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Access your purchased products, installers, updates,
                            and development resources.
                        </p>
                    </div>
                </section>

                {/* Download Information */}
                <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Package size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                My Products
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Purchased software and kits
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <RefreshCw size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                Product Updates
                            </p>
                            <p className="text-xs text-muted-foreground">
                                New versions and releases
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 sm:col-span-2 lg:col-span-1">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <BookOpen size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                Documentation
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Product guides and resources
                            </p>
                        </div>
                    </div>
                </section>

                {/* Available Downloads */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Available Downloads
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            Product files available to your account.
                        </p>
                    </div>

                    <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
                        <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-muted">
                            <ArrowDownToLine
                                size={25}
                                className="text-muted-foreground"
                            />
                        </div>

                        <h3 className="text-base font-semibold">
                            No downloads available
                        </h3>

                        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                            Your purchased products and their available
                            downloads will appear here. Once a product
                            purchase is associated with your account,
                            you'll be able to access its files and updates.
                        </p>

                        <Link
                            href="/account/licenses"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                        >
                            View My Licenses
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>

                {/* Download Information */}
                <section className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-2">
                        <Package size={18} className="text-primary" />

                        <h2 className="font-semibold">
                            About Your Downloads
                        </h2>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Downloads are associated with your purchased products.
                        Depending on the product, you'll be able to access
                        current releases, previous versions, release notes,
                        and supporting documentation.
                    </p>
                </section>

            </div>
        </main>
    );
}
