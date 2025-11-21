import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchPosts, searchPosts } from "../api/posts-api";
import { PublicationsResponse } from "../types";

type UsePublicationsQueryArgs = {
    token?: string | null;
    page: number;
    limit: number;
    search?: string;
};

export function usePublicationsQuery({
    token,
    page,
    limit,
    search,
}: UsePublicationsQueryArgs) {
    const skip = (page - 1) * limit;
    const isSearchMode = Boolean(search && search.trim().length > 0);

    return useQuery<PublicationsResponse>({
        queryKey: ["publications", token, page, limit, search],
        queryFn: async () => {
            if (!token) throw new Error("Нет токена доступа");

            if (isSearchMode) {
                return searchPosts({ token, query: search || "", limit });
            }

            return fetchPosts({ token, skip, limit });
        },
        enabled: Boolean(token),
        placeholderData: keepPreviousData,
    });
}
