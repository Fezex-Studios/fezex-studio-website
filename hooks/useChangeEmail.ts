
import * as React from "react";
import { changeEmail as changeEmailRequest } from "@/hooks/testapi";

export function useChangeEmail() {
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [success, setSuccess] = React.useState<string | null>(null);

    const changeEmail = React.useCallback(
        async (newEmail: string, currentPassword: string) => {
            setLoading(true);
            setError(null);
            setSuccess(null);

            try {
                const result = await changeEmailRequest(
                    newEmail,
                    currentPassword
                );

                setSuccess(result.message || "Email updated successfully.");

                return result;
            } catch (err) {
                const message =
                    err instanceof Error
                        ? err.message
                        : "Unable to change email.";

                setError(message);
                return null;
            } finally {
                setLoading(false);
            }
        },
        []
    );

    return {
        changeEmail,
        loading,
        error,
        success,
        clearMessages: () => {
            setError(null);
            setSuccess(null);
        },
    };
}
