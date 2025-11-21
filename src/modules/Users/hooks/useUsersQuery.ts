import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchUsers, searchUsers } from "../api/users-api";
import { UsersResponse } from "../types";

type UseUsersQueryArgs = {
    token?: string | null;
    page: number;
    limit: number;
    search?: string;
};

export function useUsersQuery({
    token,
    page,
    limit,
    search,
}: UseUsersQueryArgs) {
    const skip = (page - 1) * limit;

    return useQuery<UsersResponse>({
        queryKey: ["users", token, page, limit, search],
        queryFn: async () => {
            if (!token) {
                throw new Error("Нет токена доступа");
            }

            if (search) {
                return searchUsers({ token, query: search, limit });
            }

            return fetchUsers({ token, skip, limit });
        },
        enabled: Boolean(token),
        placeholderData: keepPreviousData,
    });
}
