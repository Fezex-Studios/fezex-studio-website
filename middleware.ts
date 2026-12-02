// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const isProtectedRoute = pathname.startsWith("/account/");

    const sessionCookie =
        req.cookies.get("better-auth.session_token") ||
        req.cookies.get("better-auth.session");

    if (isProtectedRoute && !sessionCookie) {
        const loginUrl = new URL("/sign-in", req.url);

        loginUrl.searchParams.set("from", pathname);

        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/account/:path*"],
};