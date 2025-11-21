"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/auth-store";
import { clearStoredTokens } from "../utils/token-storage";

export const useLogout = () => {
    const router = useRouter();
    const resetAuth = useAuthStore((state) => state.resetAuth);

    return useCallback(async () => {
        try {
            await fetch("/api/logout", { method: "POST" });
        } catch (error) {
            console.error("Logout request failed", error);
        } finally {
            clearStoredTokens();
            resetAuth();
            router.push("/auth");
        }
    }, [resetAuth, router]);
};
