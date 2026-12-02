
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    // Use the Netlify domain so authentication requests
    // go through the reverse proxy to the Render backend.
    baseURL:
        typeof window !== "undefined"
            ? window.location.origin
            : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",

    fetchOptions: {
        credentials: "include",
    },
});

export const authUtils = {
    async isAuthenticated() {
        try {
            const { data } = await authClient.getSession();
            return !!data?.user;
        } catch {
            return false;
        }
    },

    async getValidSession() {
        try {
            const { data } = await authClient.getSession();

            if (!data?.user || !data?.session) {
                return null;
            }

            const expiresAt = new Date(data.session.expiresAt);

            if (expiresAt < new Date()) {
                await this.signOut();
                return null;
            }

            return data;
        } catch {
            return null;
        }
    },

    async ensureValidSession() {
        const session = await this.getValidSession();

        if (!session) {
            if (typeof window !== "undefined") {
                window.location.href = "/sign-in";
            }

            return null;
        }

        return session;
    },

    async signOut() {
        try {
            await authClient.signOut();

            if (typeof window !== "undefined") {
                // Don't clear all application storage.
                // Better Auth handles its own session cookie.
                window.location.href = "/sign-in";
            }
        } catch (error) {
            console.error("Sign out error:", error);
        }
    },
};
