import type { ReactNode } from "react";
import { Suspense } from "react";

import { requireAuth } from "@/lib/auth-server";
import { ROUTE_PATHS } from "@/lib/routes";

export const instant = false;

async function AuthenticatedAccount({
                                        children,
                                    }: {
    children: ReactNode;
}) {
    await requireAuth({
        redirectTo: ROUTE_PATHS.AUTH.SIGN_IN,
    });

    return children;
}

export default function AccountLayout({
                                          children,
                                      }: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <main className="flex min-h-screen flex-1 flex-col overflow-auto">
                <Suspense
                    fallback={
                        <div className="flex min-h-screen items-center justify-center">
                            Loading account...
                        </div>
                    }
                >
                    <AuthenticatedAccount>
                        {children}
                    </AuthenticatedAccount>
                </Suspense>
            </main>
        </div>
    );
}