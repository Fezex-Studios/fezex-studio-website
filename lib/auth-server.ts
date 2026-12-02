
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const APP_URL = (
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000"
).replace(/\/+$/, "");

export const getSession = cache(async () => {
    try {
        const cookieStore = await cookies();

        const response = await fetch(
            `${APP_URL}/api/auth/get-session`,
            {
                method: "GET",
                headers: {
                    Cookie: cookieStore.toString(),
                },
                cache: "no-store",
                signal: AbortSignal.timeout(15000),
            }
        );

        if (!response.ok) {
            console.error(
                "Session fetch failed:",
                response.status,
                await response.text()
            );

            return null;
        }

        const session = await response.json();

        return session?.user ? session : null;
    } catch (error) {
        console.error("Session fetch error:", error);
        return null;
    }
});

export async function requireAuth(options?: {
    requireEmailVerified?: boolean;
    redirectTo?: string;
}) {
    const session = await getSession();

    if (!session?.user) {
        redirect(options?.redirectTo || "/sign-in");
    }

    if (
        options?.requireEmailVerified &&
        !session.user.emailVerified
    ) {
        redirect("/sign-in");
    }

    return session;
}
