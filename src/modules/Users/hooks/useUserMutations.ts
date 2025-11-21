import { useMutation } from "@tanstack/react-query";
import { createUser, deleteUser, updateUser } from "../api/users-api";
import { UpdateUserInput, User } from "../types";

type MutationOptions = {
    token?: string | null;
    onSuccess?: () => void;
};

export function useDeleteUserMutation({ token, onSuccess }: MutationOptions) {
    return useMutation({
        mutationFn: async (userId: number) => {
            if (!token) {
                throw new Error("Нет токена доступа");
            }
            return deleteUser({ token, userId });
        },
        onSuccess,
    });
}

type UpdateOptions = MutationOptions;

export function useUpdateUserMutation({ token, onSuccess }: UpdateOptions) {
    return useMutation({
        mutationFn: async ({
            userId,
            data,
        }: {
            userId: number;
            data: UpdateUserInput;
        }): Promise<User> => {
            if (!token) {
                throw new Error("Нет токена доступа");
            }

            return updateUser({ token, userId, data });
        },
        onSuccess,
    });
}

export function useCreateUserMutation({ token, onSuccess }: MutationOptions) {
    return useMutation({
        mutationFn: async (data: UpdateUserInput): Promise<User> => {
            if (!token) {
                throw new Error("Нет токена доступа");
            }
            return createUser({ token, data });
        },
        onSuccess,
    });
}
