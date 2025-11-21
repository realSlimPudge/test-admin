import { useMutation } from "@tanstack/react-query";
import { LoginArgs, LoginResponse } from "../types/types";

async function login(payload: LoginArgs) {
    const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error("Не удалось выполнить авторизацию");
    }

    return response.json() as Promise<LoginResponse>;
}

export function useLoginMutation() {
    return useMutation({ mutationFn: login });
}
