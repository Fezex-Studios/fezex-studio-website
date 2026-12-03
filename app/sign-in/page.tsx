
"use client";

import * as React from "react";
import { useState, Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { ROUTE_PATHS } from "@/lib/routes";
import {
    TurnstileWidget,
    type TurnstileWidgetHandle,
} from "@/components/auth/TurnstileWidget";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

import {
    Loader2,
    LogIn,
    Mail,
    Lock,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";
import { Separator } from "@base-ui/react";

function SignInForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState("");
    const turnstileRef = React.useRef<TurnstileWidgetHandle>(null);

    const [verificationRequired, setVerificationRequired] =
        useState(false);

    const [resending, setResending] = useState(false);
    const [resendMessage, setResendMessage] = useState("");

    const router = useRouter();
    const searchParams = useSearchParams();

    const from = searchParams.get("from");

    useEffect(() => {
        let cancelled = false;

        async function checkSession() {
            try {
                const { data } = await authClient.getSession();

                if (cancelled || !data?.user) return;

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
        setResendMessage("");
        setVerificationRequired(false);
        if (!turnstileToken) {
            setError("Complete the security check before signing in.");
            return;
        }
        setLoading(true);

        try {
            const { error: signInError } =
                await authClient.signIn.email({
                    email: email.trim().toLowerCase(),
                    password,
                }, {
                    headers: { "x-captcha-response": turnstileToken },
                });

            if (signInError) {
                // Only the error code identifies an unverified email: the
                // captcha plugin also answers 403 when verification fails.
                if (signInError.code === "EMAIL_NOT_VERIFIED") {
                    setVerificationRequired(true);
                    setError(
                        "Your email address hasn't been verified yet. Please check your inbox or request a new verification email."
                    );
                    return;
                }

                setError(
                    signInError.message ?? "Invalid email or password."
                );
                return;
            }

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
            turnstileRef.current?.reset();
        }
    };

    const handleResendVerification = async () => {
        if (!email || resending) return;

        setResending(true);
        setError("");
        setResendMessage("");

        try {
            const callbackURL = new URL(
                ROUTE_PATHS.AUTH.SIGN_IN,
                window.location.origin
            ).toString();

            const { error: resendError } =
                await authClient.sendVerificationEmail({
                    email: email.trim().toLowerCase(),
                    callbackURL,
                });

            if (resendError) {
                setError(
                    resendError.message ??
                    "Unable to resend the verification email."
                );
                return;
            }

            setResendMessage(
                "If this account requires verification, a new email has been sent. Check your inbox and spam folder."
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to resend the verification email."
            );
        } finally {
            setResending(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted/50">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                <Card className="border-2 shadow-2xl backdrop-blur-sm bg-background/95">
                    <CardHeader className="space-y-1 text-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 15,
                            }}
                            className="mx-auto mb-4"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />

                                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                                    <LogIn className="h-8 w-8 text-primary-foreground" />
                                </div>
                            </div>
                        </motion.div>

                        <CardTitle className="text-3xl font-bold">
                            Welcome Back
                        </CardTitle>

                        <CardDescription className="text-base">
                            Sign in to continue to your account
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            height: 0,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            height: "auto",
                                        }}
                                        exit={{
                                            opacity: 0,
                                            height: 0,
                                        }}
                                    >
                                        <Alert variant="destructive">
                                            <AlertCircle className="h-4 w-4" />
                                            <AlertDescription>
                                                {error}
                                            </AlertDescription>
                                        </Alert>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {resendMessage && (
                                <Alert>
                                    <CheckCircle2 className="h-4 w-4" />
                                    <AlertDescription>
                                        {resendMessage}
                                    </AlertDescription>
                                </Alert>
                            )}

                            <div className="space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="flex items-center gap-2"
                                >
                                    <Mail className="h-4 w-4" />
                                    Email
                                </Label>

                                <div className="relative">
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        disabled={loading}
                                        required
                                        className="pl-10"
                                    />

                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="password"
                                    className="flex items-center gap-2"
                                >
                                    <Lock className="h-4 w-4" />
                                    Password
                                </Label>
                                <div className="flex justify-end">
                                    <Link
                                        href="/forgot-password"
                                        className="text-sm text-primary hover:underline font-medium"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        disabled={loading}
                                        required
                                        className="pl-10"
                                    />

                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>

                            <TurnstileWidget
                                ref={turnstileRef}
                                action="login"
                                onToken={setTurnstileToken}
                            />

                            <Button
                                type="submit"
                                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
                                disabled={loading || !turnstileToken}
                                size="lg"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    "Sign In"
                                )}
                            </Button>

                            {verificationRequired && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full"
                                    onClick={handleResendVerification}
                                    disabled={resending || !email}
                                >
                                    {resending ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Sending verification email...
                                        </>
                                    ) : (
                                        <>
                                            <Mail className="mr-2 h-4 w-4" />
                                            Resend verification email
                                        </>
                                    )}
                                </Button>
                            )}
                        </form>
                    </CardContent>

                    <CardFooter className="flex flex-col space-y-4">
                        <Separator />

                        <div className="text-sm text-center text-muted-foreground">
                            Don&apos;t have an account?{" "}
                            <Link
                                href={ROUTE_PATHS.AUTH.SIGN_UP}
                                className="text-primary hover:underline font-semibold"
                            >
                                Sign up
                            </Link>
                        </div>
                    </CardFooter>
                </Card>
            </motion.div>
        </div>
    );
}

export default function SignInPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            }
        >
            <SignInForm />
        </Suspense>
    );
}
