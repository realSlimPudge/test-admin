import { PublicationsResponse } from "../types";

const BASE_URL = "https://dummyjson.com/auth/posts";
const SELECT_FIELDS = "id,title,tags,reactions,views";

type FetchPostsArgs = {
    token: string;
    skip: number;
    limit: number;
};

export async function fetchPosts({
    token,
    skip,
    limit,
}: FetchPostsArgs): Promise<PublicationsResponse> {
    const url = new URL(BASE_URL);
    url.searchParams.set("skip", String(skip));
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("select", SELECT_FIELDS);

    const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
        throw new Error("Не удалось получить публикации");
    }

    return response.json();
}

type SearchPostsArgs = {
    token: string;
    query: string;
    limit?: number;
};

export async function searchPosts({
    token,
    query,
    limit = 20,
}: SearchPostsArgs): Promise<PublicationsResponse> {
    const url = new URL("https://dummyjson.com/posts/search");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("select", SELECT_FIELDS);

    const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
        throw new Error("Не удалось выполнить поиск публикаций");
    }

    const result = (await response.json()) as PublicationsResponse;

    // API возвращает поле posts; проверим на всякий случай структуру
    return {
        posts: result.posts,
        total: result.total,
        skip: result.skip,
        limit: result.limit,
    };
}
