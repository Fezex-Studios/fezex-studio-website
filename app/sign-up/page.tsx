
"use client";

import * as React from "react";
import { Suspense, useEffect, useState } from "react";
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
import { Progress } from "@/components/ui/progress";

import {
    FiUserPlus,
    FiMail,
    FiLock,
    FiUser,
    FiEye,
    FiEyeOff,
    FiArrowLeft,
    FiAlertCircle,
    FiLoader,
    FiCheckCircle,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";

function SignUpForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState("");
    const turnstileRef = React.useRef<TurnstileWidgetHandle>(null);

    const [verificationPending, setVerificationPending] = useState(false);
    const [resending, setResending] = useState(false);
    const [resendMessage, setResendMessage] = useState("");

    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        let cancelled = false;

        async function checkSession() {
            try {
                const { data } = await authClient.getSession();

                if (cancelled || !data?.user) return;

                const redirectTo =
                    searchParams.get("from") ??
                    ROUTE_PATHS.ACCOUNT.DASHBOARD;

                router.replace(redirectTo);
            } catch (err) {
                console.error("Session check failed:", err);
            }
        }

        checkSession();

        return () => {
            cancelled = true;
        };
    }, [router, searchParams]);

    const getPasswordStrength = (pwd: string): number => {
        let strength = 0;

        if (pwd.length >= 8) strength += 25;
        if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength += 25;
        if (/\d/.test(pwd)) strength += 25;
        if (/[^a-zA-Z\d]/.test(pwd)) strength += 25;

        return strength;
    };

    const passwordStrength = getPasswordStrength(password);

    const getStrengthColor = (strength: number) => {
        if (strength <= 25) return "bg-destructive";
        if (strength <= 50) return "bg-yellow-500";
        if (strength <= 75) return "bg-blue-500";
        return "bg-green-500";
    };

    const getStrengthText = (strength: number) => {
        if (strength <= 25) return "Weak";
        if (strength <= 50) return "Fair";
        if (strength <= 75) return "Good";
        return "Strong";
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (loading) return;

        if (passwordStrength < 50) {
            setError("Please choose a stronger password.");
            return;
        }

        if (!turnstileToken) {
            setError("Complete the security check before creating your account.");
            return;
        }

        setError("");
        setResendMessage("");
        setLoading(true);

        try {
            const callbackURL = new URL(
                "/email-verified",
                window.location.origin
            ).toString();

            const { error: signUpError } =
                await authClient.signUp.email({
                    name: name.trim(),
                    email: email.trim().toLowerCase(),
                    password,
                    callbackURL,
                }, {
                    headers: { "x-captcha-response": turnstileToken },
                });

            if (signUpError) {
                setError(
                    signUpError.message ?? "Unable to create your account."
                );
                return;
            }

            // Do not send the user to the dashboard yet.
            // They must verify their email first.
            setVerificationPending(true);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to create your account. Please try again."
            );
        } finally {
            setLoading(false);
            turnstileRef.current?.reset();
        }
    };

    const handleResendVerification = async () => {
        if (!email || resending) return;

        setResending(true);
        setResendMessage("");
        setError("");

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
                "If your account needs verification, a new email has been sent. Check your inbox and spam folder."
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

    if (verificationPending) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted/50">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    <Card className="border-2 shadow-2xl bg-background/95">
                        <CardHeader className="text-center space-y-3">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <FiMail className="h-8 w-8 text-primary" />
                            </div>

                            <CardTitle className="text-2xl">
                                Check your email
                            </CardTitle>

                            <CardDescription className="text-base">
                                We&apos;ve processed your registration. Check your
                                inbox for a verification link to activate your
                                Fezex Studio account.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="rounded-lg border bg-muted/40 p-4 text-center">
                                <p className="text-sm text-muted-foreground">
                                    Verification email sent to
                                </p>
                                <p className="font-semibold break-all mt-1">
                                    {email}
                                </p>
                            </div>

                            <Alert>
                                <FiCheckCircle className="h-4 w-4" />
                                <AlertDescription>
                                    The verification link expires after one
                                    hour. Check your spam or junk folder if
                                    you don&apos;t see it.
                                </AlertDescription>
                            </Alert>

                            {error && (
                                <Alert variant="destructive">
                                    <FiAlertCircle className="h-4 w-4" />
                                    <AlertDescription>
                                        {error}
                                    </AlertDescription>
                                </Alert>
                            )}

                            {resendMessage && (
                                <Alert>
                                    <FiCheckCircle className="h-4 w-4" />
                                    <AlertDescription>
                                        {resendMessage}
                                    </AlertDescription>
                                </Alert>
                            )}

                            <Button
                                type="button"
                                className="w-full"
                                onClick={handleResendVerification}
                                disabled={resending}
                            >
                                {resending ? (
                                    <>
                                        <FiLoader className="mr-2 h-4 w-4 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <FiMail className="mr-2 h-4 w-4" />
                                        Resend verification email
                                    </>
                                )}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full"
                                onClick={() =>
                                    router.push(ROUTE_PATHS.AUTH.SIGN_IN)
                                }
                            >
                                Back to Sign In
                            </Button>
                        </CardContent>

                        <CardFooter className="justify-center">
                            <p className="text-xs text-muted-foreground text-center">
                                If you didn&apos;t create this account, you can
                                safely ignore this email.
                            </p>
                        </CardFooter>
                    </Card>
                </motion.div>
            </div>
        );
    }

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

                <motion.div
                    className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.5, 0.3, 0.5],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 0.5,
                    type: "spring",
                    damping: 15,
                }}
                className="w-full max-w-md relative z-10"
            >
                <Card className="border-2 shadow-2xl backdrop-blur-sm bg-background/95">
                    <CardHeader className="space-y-1 text-center pb-4">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 15,
                                delay: 0.1,
                            }}
                            className="mx-auto mb-4"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />

                                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                                    <FiUserPlus className="h-8 w-8 text-primary-foreground" />
                                </div>
                            </div>
                        </motion.div>

                        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            Create Account
                        </CardTitle>

                        <CardDescription className="text-base mt-2">
                            Join us today and start your journey
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <AnimatePresence mode="wait">
                                {error && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            height: 0,
                                            scale: 0.95,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            height: "auto",
                                            scale: 1,
                                        }}
                                        exit={{
                                            opacity: 0,
                                            height: 0,
                                            scale: 0.95,
                                        }}
                                    >
                                        <Alert variant="destructive">
                                            <FiAlertCircle className="h-4 w-4" />
                                            <AlertDescription>
                                                {error}
                                            </AlertDescription>
                                        </Alert>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="name"
                                    className="text-sm font-medium flex items-center gap-2"
                                >
                                    <FiUser className="h-4 w-4 text-muted-foreground" />
                                    Full Name
                                </Label>

                                <div className="relative">
                                    <Input
                                        id="name"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        disabled={loading}
                                        required
                                        className="pl-10 bg-muted/50 border-2 focus:border-primary"
                                    />

                                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                                    {name && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute right-3 top-1/2 -translate-y-1/2"
                                        >
                                            <HiSparkles className="h-4 w-4 text-primary animate-pulse" />
                                        </motion.div>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="text-sm font-medium flex items-center gap-2"
                                >
                                    <FiMail className="h-4 w-4 text-muted-foreground" />
                                    Email Address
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
                                        className="pl-10 bg-muted/50 border-2 focus:border-primary"
                                    />

                                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="password"
                                    className="text-sm font-medium flex items-center gap-2"
                                >
                                    <FiLock className="h-4 w-4 text-muted-foreground" />
                                    Password
                                </Label>

                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a strong password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        disabled={loading}
                                        required
                                        className="pl-10 pr-10 bg-muted/50 border-2 focus:border-primary"
                                    />

                                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0 hover:bg-transparent"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        {showPassword ? (
                                            <FiEyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <FiEye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>

                                {password && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-1 pt-1"
                                    >
                                        <div className="flex items-center justify-between">
                                            <Progress
                                                value={passwordStrength}
                                                className={`h-1.5 ${getStrengthColor(passwordStrength)}`}
                                            />

                                            <span className="text-xs text-muted-foreground ml-2 min-w-[45px]">
                                                {getStrengthText(passwordStrength)}
                                            </span>
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                            <TurnstileWidget
                                ref={turnstileRef}
                                action="signup"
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
                                        <FiLoader className="mr-2 h-4 w-4 animate-spin" />
                                        Creating account...
                                    </>
                                ) : (
                                    <>
                                        <FiUserPlus className="mr-2 h-4 w-4" />
                                        Sign Up
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>

                    <CardFooter className="flex flex-col space-y-4 pb-6">
                        <div className="text-center text-sm text-muted-foreground">
                            Already have an account?{" "}
                            <Link
                                href={ROUTE_PATHS.AUTH.SIGN_IN}
                                className="text-primary hover:underline font-semibold"
                            >
                                Sign in
                            </Link>
                        </div>

                        <motion.div
                            whileHover={{ x: -5 }}
                            className="text-center"
                        >
                            <Button
                                variant="ghost"
                                onClick={() => router.push("/")}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <FiArrowLeft className="mr-2 h-4 w-4" />
                                Back to Home
                            </Button>
                        </motion.div>
                    </CardFooter>
                </Card>

                <p className="text-center text-xs text-muted-foreground mt-4">
                    By signing up, you agree to our{" "}
                    <Link
                        href="/terms"
                        className="text-primary hover:underline"
                    >
                        Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                        href="/privacy"
                        className="text-primary hover:underline"
                    >
                        Privacy Policy
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}

export default function SignUpPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <FiLoader className="h-8 w-8 animate-spin" />
                </div>
            }
        >
            <SignUpForm />
        </Suspense>
    );
}
