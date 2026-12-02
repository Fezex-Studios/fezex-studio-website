
import type { ReactNode } from "react";

import { requireAuth } from "@/lib/auth-server";
import { ROUTE_PATHS } from "@/lib/routes";

export const instant = false;

export default async function AccountLayout({
                                                children,
                                            }: {
    children: ReactNode;
}) {
    await requireAuth({
        redirectTo: ROUTE_PATHS.AUTH.SIGN_IN,
    });

    return (
        <div className="min-h-screen bg-background text-foreground">
            <main className="flex min-h-screen flex-1 flex-col overflow-auto">
                {children}
            </main>
        </div>
    );
}
