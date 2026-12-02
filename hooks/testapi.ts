
import type { ProfileFormData } from "@/types/Profile/profileFormatData";

const API_URL = "/api/backend";

async function handleResponse<T>(res: Response): Promise<T> {
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(
            data.message || data.error || "Something went wrong"
        );
    }

    return data as T;
}

export async function getProfile() {
    const res = await fetch(`${API_URL}/profile/me`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
    });

    return handleResponse<ProfileFormData>(res);
}

export async function getPublicProfile(username: string) {
    const res = await fetch(
        `${API_URL}/profile/${encodeURIComponent(username)}`,
        {
            method: "GET",
            cache: "no-store",
        }
    );

    if (res.status === 404) return null;

    return handleResponse<ProfileFormData>(res);
}

export async function updateProfile(data: Partial<ProfileFormData>) {
    const res = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
    });

    return handleResponse<{ ok: boolean }>(res);
}

export async function changeEmail(
    newEmail: string,
    currentPassword: string
) {
    const res = await fetch(`${API_URL}/profile/email`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            newEmail,
            currentPassword,
        }),
    });

    return handleResponse<{
        ok: boolean;
        message: string;
        email: string;
    }>(res);
}

export async function testAPIRequest() {
    const res = await fetch(`${API_URL}/test`, {
        credentials: "include",
        cache: "no-store",
    });

    if (res.status === 404) return null;

    return handleResponse(res);
}
