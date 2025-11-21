import { cookies } from "next/headers";

const PROFILE_URL = "https://dummyjson.com/auth/me";

export default async function getCurrentUser() {
    const token = (await cookies()).get("accessToken")?.value || null;

    if (!token) {
        return null;
    }

    const response = await fetch(PROFILE_URL, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    if (!response.ok) {
        return null;
    }

    return response.json();
}
