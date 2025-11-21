export type StoredTokens = {
    accessToken: string | null;
    refreshToken: string | null;
};

export const TOKEN_STORAGE_KEYS = {
    access: "accessToken",
    refresh: "refreshToken",
} as const;

const isBrowser = () => typeof window !== "undefined";

export const readStoredTokens = (): StoredTokens => {
    if (!isBrowser()) {
        return { accessToken: null, refreshToken: null };
    }

    return {
        accessToken: localStorage.getItem(TOKEN_STORAGE_KEYS.access),
        refreshToken: localStorage.getItem(TOKEN_STORAGE_KEYS.refresh),
    };
};

export const persistStoredTokens = ({
    accessToken,
    refreshToken,
}: StoredTokens) => {
    if (!isBrowser()) {
        return;
    }

    if (accessToken) {
        localStorage.setItem(TOKEN_STORAGE_KEYS.access, accessToken);
    } else {
        localStorage.removeItem(TOKEN_STORAGE_KEYS.access);
    }

    if (refreshToken) {
        localStorage.setItem(TOKEN_STORAGE_KEYS.refresh, refreshToken);
    } else {
        localStorage.removeItem(TOKEN_STORAGE_KEYS.refresh);
    }
};

export const clearStoredTokens = () => {
    if (!isBrowser()) {
        return;
    }

    localStorage.removeItem(TOKEN_STORAGE_KEYS.access);
    localStorage.removeItem(TOKEN_STORAGE_KEYS.refresh);
};
