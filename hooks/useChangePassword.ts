
"use client";

import * as React from "react";
import { authClient } from "@/lib/auth-client";

export function useChangePassword() {
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [success, setSuccess] = React.useState(false);

    const changePassword = React.useCallback(
        async (currentPassword: string, newPassword: string): Promise<boolean> => {
            setLoading(true);
            setError(null);
            setSuccess(false);

            try {
                const { error } = await authClient.changePassword({
                    currentPassword,
                    newPassword,
                    revokeOtherSessions: true,
                });

                if (error) {
                    throw new Error(error.message);
                }

                setSuccess(true);
                return true;
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );

                return false;
            } finally {
                setLoading(false);
            }
        },
        []
    );

    return {
        changePassword,
        loading,
        error,
        success,
    };
}
