import { create } from "zustand";
import { LoginResponse } from "../types/types";
import {
    clearStoredTokens,
    persistStoredTokens,
    readStoredTokens,
} from "../utils/token-storage";

type AuthState = {
    accessToken: string | null;
    refreshToken: string | null;
    user: Omit<LoginResponse, "accessToken" | "refreshToken"> | null;
    setAuth: (payload: LoginResponse) => void;
    resetAuth: () => void;
};

const initialTokens = readStoredTokens();

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: initialTokens.accessToken,
    refreshToken: initialTokens.refreshToken,
    user: null,
    setAuth: (payload) => {
        persistStoredTokens({
            accessToken: payload.accessToken,
            refreshToken: payload.refreshToken,
        });

        set({
            accessToken: payload.accessToken,
            refreshToken: payload.refreshToken,
            user: {
                id: payload.id,
                username: payload.username,
                email: payload.email,
                firstName: payload.firstName,
                lastName: payload.lastName,
                gender: payload.gender,
                image: payload.image,
            },
        });
    },
    resetAuth: () => {
        clearStoredTokens();
        set({ accessToken: null, refreshToken: null, user: null });
    },
}));
