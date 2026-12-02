
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";

const BACKEND_URL = (
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:3001"
).replace(/\/+$/, "");

export async function getSession() {
    // Ensure this runs at request time, not during prerendering.
    await connection();

    // Read the incoming request's authentication cookies.
    const cookieStore = await cookies();
    const cookieString = cookieStore.toString();

    try {
        const response = await fetch(
            `${BACKEND_URL}/api/auth/get-session`,
            {
                method: "GET",
                headers: {
                    Cookie: cookieString,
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
}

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
