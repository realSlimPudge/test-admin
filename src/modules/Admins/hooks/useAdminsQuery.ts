import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchAdmins, searchAdmins } from "../api/admins-api";
import { UsersResponse } from "@/modules/Users/types";

type UseAdminsQueryArgs = {
    token?: string | null;
    page: number;
    limit: number;
    search?: string;
};

export function useAdminsQuery({
    token,
    page,
    limit,
    search,
}: UseAdminsQueryArgs) {
    const skip = (page - 1) * limit;
    const isSearchMode = Boolean(search && search.trim().length > 0);

    return useQuery<UsersResponse>({
        queryKey: ["admins", token, page, limit, search],
        queryFn: async () => {
            if (!token) throw new Error("Нет токена доступа");

            if (isSearchMode) {
                return searchAdmins({ token, query: search || "", limit });
            }

            return fetchAdmins({ token, skip, limit });
        },
        enabled: Boolean(token),
        placeholderData: keepPreviousData,
    });
}
