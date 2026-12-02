
"use client";

import * as React from "react";
import { useState, Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { ROUTE_PATHS } from "@/lib/routes";

// Keep your existing UI component imports here.

function SignInForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const searchParams = useSearchParams();

    const from = searchParams.get("from");

    // If the user is already signed in, send them to the dashboard.
    useEffect(() => {
        let cancelled = false;

        async function checkSession() {
            try {
                const { data, error } = await authClient.getSession();

                if (cancelled || error || !data?.user) {
                    return;
                }

                router.replace(
                    from ?? ROUTE_PATHS.ACCOUNT.DASHBOARD
                );
            } catch (err) {
                console.error("Session check failed:", err);
            }
        }

        checkSession();

        return () => {
            cancelled = true;
        };
    }, [router, from]);

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (loading) return;

        setError("");
        setLoading(true);

        try {
            const { error: signInError } =
                await authClient.signIn.email({
                    email,
                    password,
                });

            if (signInError) {
                setError(
                    signInError.message ?? "Invalid email or password."
                );
                return;
            }

            // Successful login: redirect to the requested page
            // or the account dashboard by default.
            router.replace(
                from ?? ROUTE_PATHS.ACCOUNT.DASHBOARD
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to sign in. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Keep your existing sign-in UI here. */}

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    autoComplete="email"
                    required
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    autoComplete="current-password"
                    required
                />

                {error && (
                    <p role="alert" className="text-sm text-destructive">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Sign in"}
                </button>
            </form>

            <p>
                Don't have an account?{" "}
                <Link href={ROUTE_PATHS.AUTH.SIGN_UP}>
                    Sign up
                </Link>
            </p>
        </div>
    );
}

export default function SignInPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SignInForm />
        </Suspense>
    );
}
