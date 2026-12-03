import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {ROUTE_PATHS} from "@/lib/routes";

export default function EmailVerifiedPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-6">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                    <CheckCircle2 className="h-9 w-9 text-green-500" />
                </div>

                <h1 className="text-3xl font-bold tracking-tight">
                    Email Verified!
                </h1>

                <p className="mt-3 text-muted-foreground">
                    Your email address has been successfully verified.
                    Your Fezex Studio account is ready.
                </p>

                <Link href={ROUTE_PATHS.ACCOUNT.DASHBOARD}>
                    Continue to Dashboard
                </Link>

                <p className="mt-5 text-sm text-muted-foreground">
                    Welcome to Fezex Studio.
                </p>
            </div>
        </main>
    );
}