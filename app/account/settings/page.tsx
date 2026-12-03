
"use client";

import * as React from "react";

import { useOwnProfile } from "@/hooks/useProfile";
import { useChangePassword } from "@/hooks/useChangePassword";
import { useChangeEmail } from "@/hooks/useChangeEmail";
import { authClient } from "@/lib/auth-client";

export default function SettingsPage() {
    const {
        profile,
        loading,
        error,
        refetch,
    } = useOwnProfile();

    const {
        changePassword,
        loading: pwLoading,
        error: pwError,
        success: pwSuccess,
    } = useChangePassword();

    const {
        step,
        loading: emailLoading,
        error: emailError,
        requestChange,
        confirmChange,
    } = useChangeEmail();
    const { data: session } = authClient.useSession();

    const [newEmail, setNewEmail] = React.useState("");
    const [otp, setOtp] = React.useState("");

    const [currentPassword, setCurrentPassword] = React.useState("");
    const [newPassword, setNewPassword] = React.useState("");

    if (loading) {
        return (
            <div className="min-h-screen bg-[#080815] text-white flex items-center justify-center">
                <p className="text-white/50">Loading settings...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#080815] text-white flex items-center justify-center">
                <p className="text-red-500">Error: {error}</p>
            </div>
        );
    }

    async function handleEmailRequest() {
        if (!newEmail.trim()) return;

        await requestChange(newEmail.trim());
    }

    async function handleEmailConfirmation() {
        if (!newEmail.trim() || !otp.trim()) return;

        const result = await confirmChange(
            newEmail.trim(),
            otp.trim()
        );

        if (result) {
            setNewEmail("");
            setOtp("");
            await refetch();
        }
    }

    async function handlePasswordChange() {
        await changePassword(currentPassword, newPassword);

        setCurrentPassword("");
        setNewPassword("");
    }

    return (
        <div className="min-h-screen bg-[#080815] text-white">
            <div className="max-w-4xl mx-auto px-4 md:px-8 py-10">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-black tracking-tight">
                        Settings
                    </h1>

                    <p className="text-sm text-white/30 mt-1">
                        Manage your account preferences
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6">

                    {/* Sidebar */}
                    <aside className="md:w-52 shrink-0">
                        <button
                            type="button"
                            className="border-2 border-primary rounded-2xl py-1 px-3"
                        >
                            Account Settings
                        </button>
                    </aside>

                    {/* Settings content */}
                    <div className="flex-1 space-y-8">

                        {/* Account information */}
                        <section className="space-y-2">
                            <h2 className="text-lg font-semibold">
                                Account Information
                            </h2>

                            <p className="text-sm text-white/50">
                                Current name: {profile?.displayName}
                            </p>

                            <p className="text-sm text-white/50">
                                Current email: {session?.user.email ?? "Loading ..."}
                            </p>
                        </section>

                        {/* Email change */}
                        <section className="space-y-4">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    Change Email
                                </h2>

                                <p className="text-sm text-white/40 mt-1">
                                    {step === "idle" &&
                                        "Enter your new email address. We'll send you a verification code."}

                                    {step === "otp-sent" &&
                                        `Enter the verification code sent to ${newEmail}.`}

                                    {step === "done" &&
                                        "Your email address has been successfully updated."}
                                </p>
                            </div>

                            {step === "idle" && (
                                <>
                                    <input
                                        type="email"
                                        autoComplete="email"
                                        className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-full outline-none focus:border-primary"
                                        placeholder="new-email@example.com"
                                        value={newEmail}
                                        onChange={(e) =>
                                            setNewEmail(e.target.value)
                                        }
                                    />

                                    <button
                                        type="button"
                                        onClick={handleEmailRequest}
                                        disabled={
                                            emailLoading ||
                                            !newEmail.trim()
                                        }
                                        className="bg-primary rounded-xl px-4 py-2 disabled:opacity-50"
                                    >
                                        {emailLoading
                                            ? "Sending code..."
                                            : "Send Verification Code"}
                                    </button>
                                </>
                            )}

                            {step === "otp-sent" && (
                                <>
                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        maxLength={6}
                                        className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-full outline-none focus:border-primary tracking-[0.4em]"
                                        placeholder="Enter OTP"
                                        value={otp}
                                        onChange={(e) =>
                                            setOtp(
                                                e.target.value.replace(
                                                    /\D/g,
                                                    ""
                                                )
                                            )
                                        }
                                    />

                                    <button
                                        type="button"
                                        onClick={handleEmailConfirmation}
                                        disabled={
                                            emailLoading ||
                                            !otp.trim()
                                        }
                                        className="bg-primary rounded-xl px-4 py-2 disabled:opacity-50"
                                    >
                                        {emailLoading
                                            ? "Verifying..."
                                            : "Verify Email"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleEmailRequest}
                                        disabled={emailLoading}
                                        className="text-sm text-white/50 hover:text-white"
                                    >
                                        Resend verification code
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOtp("");
                                            setNewEmail("");
                                            // The hook has no reset method,
                                            // so reload the page to restart.
                                            window.location.reload();
                                        }}
                                        disabled={emailLoading}
                                        className="text-sm text-white/50 hover:text-white"
                                    >
                                        Cancel
                                    </button>
                                </>
                            )}

                            {step === "done" && (
                                <div className="space-y-3">
                                    <p className="text-green-500 text-sm">
                                        Email updated successfully!
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => window.location.reload()}
                                        className="text-sm text-white/60 hover:text-white"
                                    >
                                        Done
                                    </button>
                                </div>
                            )}

                            {emailError && (
                                <p className="text-red-500 text-sm">
                                    {emailError}
                                </p>
                            )}
                        </section>

                        {/* Password change */}
                        <section className="space-y-4">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    Change Password
                                </h2>

                                <p className="text-sm text-white/40 mt-1">
                                    Update your account password.
                                </p>
                            </div>

                            <input
                                type="password"
                                autoComplete="current-password"
                                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-full outline-none focus:border-primary"
                                placeholder="Current password"
                                value={currentPassword}
                                onChange={(e) =>
                                    setCurrentPassword(e.target.value)
                                }
                            />

                            <input
                                type="password"
                                autoComplete="new-password"
                                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-full outline-none focus:border-primary"
                                placeholder="New password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(e.target.value)
                                }
                            />

                            <button
                                type="button"
                                onClick={handlePasswordChange}
                                disabled={
                                    pwLoading ||
                                    !currentPassword ||
                                    !newPassword
                                }
                                className="bg-primary rounded-xl px-4 py-2 disabled:opacity-50"
                            >
                                {pwLoading
                                    ? "Updating..."
                                    : "Update Password"}
                            </button>

                            {pwSuccess && (
                                <p className="text-green-500 text-sm">
                                    Password updated successfully.
                                </p>
                            )}

                            {pwError && (
                                <p className="text-red-500 text-sm">
                                    {pwError}
                                </p>
                            )}
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
}
