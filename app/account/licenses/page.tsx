
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    KeyRound,
    Package,
    ShieldCheck,
} from "lucide-react";

export default function LicensesPage() {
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
                            Fezex Studio / Account / Licenses
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            My Licenses
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            View and manage the licenses associated with your purchases.
                        </p>
                    </div>
                </section>

                {/* License Overview */}
                <section className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <KeyRound size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                Product Licenses
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Your purchased product entitlements
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <ShieldCheck size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                License Management
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Activation and license information
                            </p>
                        </div>
                    </div>
                </section>

                {/* Licenses List */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Your Licenses
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            Licenses issued for your purchased Fezex Studio products.
                        </p>
                    </div>

                    <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
                        <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-muted">
                            <KeyRound
                                size={25}
                                className="text-muted-foreground"
                            />
                        </div>

                        <h3 className="text-base font-semibold">
                            No licenses available
                        </h3>

                        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                            When you purchase a Fezex Studio product,
                            its license information will appear here.
                            You will be able to view its status and
                            manage available activations.
                        </p>

                        <Link
                            href="/account/downloads"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                        >
                            View Downloads
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>

                {/* License Information */}
                <section className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={18} className="text-primary" />
                        <h2 className="font-semibold">
                            About Product Licenses
                        </h2>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        Product licenses establish your right to use
                        purchased Fezex Studio software and development kits.
                        License terms, activation limits, and usage rights
                        depend on the product and its applicable license agreement.
                    </p>
                </section>

            </div>
        </main>
    );
}
