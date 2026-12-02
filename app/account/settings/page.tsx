
"use client";

import * as React from "react";

import {
    useOwnProfile,
    useUpdateProfile,
} from "@/hooks/useProfile";

import { useChangePassword } from "@/hooks/useChangePassword";
import { useChangeEmail } from "@/hooks/useChangeEmail";

export default function SettingsPage() {
    const {
        profile,
        loading,
        error,
        refetch,
    } = useOwnProfile();

    const {
        save,
        saving,
        error: saveError,
    } = useUpdateProfile();

    const {
        changePassword,
        loading: pwLoading,
        error: pwError,
        success: pwSuccess,
    } = useChangePassword();

    const {
        changeEmail,
        loading: emailLoading,
        error: emailError,
        success: emailSuccess,
    } = useChangeEmail();

    const [newEmail, setNewEmail] = React.useState("");
    const [emailPassword, setEmailPassword] = React.useState("");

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

    async function handleEmailChange() {
        const result = await changeEmail(
            newEmail.trim(),
            emailPassword
        );

        if (result) {
            setNewEmail("");
            setEmailPassword("");
            await refetch();
        }
    }

    async function handlePasswordChange() {
        const result = await changePassword(
            currentPassword,
            newPassword
        );

        if (result !== false) {
            setCurrentPassword("");
            setNewPassword("");
        }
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
                                Current email: {profile?.email}
                            </p>
                        </section>

                        {/* Email change */}
                        <section className="space-y-4">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    Change Email
                                </h2>

                                <p className="text-sm text-white/40 mt-1">
                                    Enter your new email address and confirm
                                    your current password.
                                </p>
                            </div>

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

                            <input
                                type="password"
                                autoComplete="current-password"
                                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-full outline-none focus:border-primary"
                                placeholder="Current password"
                                value={emailPassword}
                                onChange={(e) =>
                                    setEmailPassword(e.target.value)
                                }
                            />

                            <button
                                type="button"
                                onClick={handleEmailChange}
                                disabled={
                                    emailLoading ||
                                    !newEmail.trim() ||
                                    !emailPassword
                                }
                                className="bg-primary rounded-xl px-4 py-2 disabled:opacity-50"
                            >
                                {emailLoading
                                    ? "Updating..."
                                    : "Update Email"}
                            </button>

                            {emailSuccess && (
                                <p className="text-green-500 text-sm">
                                    {emailSuccess}
                                </p>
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

                        {saveError && (
                            <p className="text-red-500 text-sm">
                                {saveError}
                            </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
