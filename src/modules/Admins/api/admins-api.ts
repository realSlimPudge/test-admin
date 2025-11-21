import { USERS_SELECT_FIELDS } from "@/modules/Users/api/users-api";
import { User, UsersResponse } from "@/modules/Users/types";

type FetchAdminsArgs = {
    token: string;
    skip: number;
    limit: number;
};

export async function fetchAdmins({
    token,
    skip,
    limit,
}: FetchAdminsArgs): Promise<UsersResponse> {
    const url = new URL(
        "https://dummyjson.com/auth/users/filter?key=role&value=admin"
    );
    url.searchParams.set("skip", String(skip));
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("select", USERS_SELECT_FIELDS);

    const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
        throw new Error("Не удалось получить список администраторов");
    }

    return response.json();
}

type SearchAdminsArgs = {
    token: string;
    query: string;
    limit?: number;
};

export async function searchAdmins({
    token,
    query,
    limit = 20,
}: SearchAdminsArgs): Promise<UsersResponse> {
    const url = new URL("https://dummyjson.com/users/search");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("select", USERS_SELECT_FIELDS);

    const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
        throw new Error("Не удалось выполнить поиск администраторов");
    }

    const result = (await response.json()) as UsersResponse;
    const admins = result.users.filter(
        (user: User) => user.role?.toLowerCase() === "admin"
    );

    return {
        ...result,
        users: admins,
        total: admins.length,
        skip: 0,
        limit,
    };
}
