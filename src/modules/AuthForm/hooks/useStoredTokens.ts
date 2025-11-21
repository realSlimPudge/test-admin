"use client";

import { useCallback, useEffect, useState } from "react";
import {
    clearStoredTokens,
    persistStoredTokens,
    readStoredTokens,
    StoredTokens,
    TOKEN_STORAGE_KEYS,
} from "../utils/token-storage";

type UseStoredTokensValue = StoredTokens & {
    setTokens: (tokens: Partial<StoredTokens>) => void;
    clearTokens: () => void;
    refreshFromStorage: () => void;
};

export const useStoredTokens = (): UseStoredTokensValue => {
    const [tokens, setTokensState] = useState<StoredTokens>(() =>
        readStoredTokens()
    );

    const syncTokens = useCallback(() => {
        setTokensState(readStoredTokens());
    }, []);

    const setTokens = useCallback((payload: Partial<StoredTokens>) => {
        const latest = { ...readStoredTokens(), ...payload };
        persistStoredTokens(latest);
        setTokensState(latest);
    }, []);

    const clearTokensState = useCallback(() => {
        clearStoredTokens();
        setTokensState({ accessToken: null, refreshToken: null });
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        const tokenKeys = new Set<string>([
            TOKEN_STORAGE_KEYS.access,
            TOKEN_STORAGE_KEYS.refresh,
        ]);

        const handleStorage = (event: StorageEvent) => {
            if (!event.key || !tokenKeys.has(event.key)) {
                return;
            }

            syncTokens();
        };

        window.addEventListener("storage", handleStorage);

        return () => {
            window.removeEventListener("storage", handleStorage);
        };
    }, [syncTokens]);

    return {
        ...tokens,
        setTokens,
        clearTokens: clearTokensState,
        refreshFromStorage: syncTokens,
    };
};
