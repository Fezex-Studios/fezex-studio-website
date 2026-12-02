
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BACKEND_URL =
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    "http://localhost:3001";

export const getSession = cache(async () => {
    const cookieStore = await cookies();
    const cookieString = cookieStore.toString();

    try {
        const res = await fetch(
            `${BACKEND_URL}/api/auth/get-session`,
            {
                method: "GET",
                headers: {
                    Cookie: cookieString,
                },
                cache: "no-store",
                signal: AbortSignal.timeout(10000),
            }
        );

        if (!res.ok) {
            console.error("Session fetch failed:", res.status);
            return null;
        }

        return await res.json();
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

    if (options?.requireEmailVerified && !session.user.emailVerified) {
        redirect("/sign-in");
    }

    return session;
}
