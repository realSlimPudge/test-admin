import { UpdateUserInput, User, UsersResponse } from "../types";

const BASE_URL = "https://dummyjson.com/auth/users";
export const USERS_SELECT_FIELDS =
    "id,firstName,lastName,maidenName,email,birthDate,gender,role";

type FetchUsersArgs = {
    token: string;
    skip: number;
    limit: number;
    select?: string;
};

export async function fetchUsers({
    token,
    skip,
    limit,
    select = USERS_SELECT_FIELDS,
}: FetchUsersArgs): Promise<UsersResponse> {
    const url = new URL(BASE_URL);
    url.searchParams.set("skip", String(skip));
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("select", select);

    const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
        throw new Error("Не удалось получить пользователей");
    }

    return response.json();
}

type SearchUsersArgs = {
    token: string;
    query: string;
    limit?: number;
};

export async function searchUsers({
    token,
    query,
    limit = 20,
}: SearchUsersArgs): Promise<UsersResponse> {
    const url = new URL("https://dummyjson.com/users/search");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", String(limit));

    const response = await fetch(url.toString(), {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error("Не удалось выполнить поиск пользователей");
    }

    return response.json();
}

type UpdateUserArgs = {
    token: string;
    userId: number;
    data: UpdateUserInput;
};

export async function updateUser({
    token,
    userId,
    data,
}: UpdateUserArgs): Promise<User> {
    const response = await fetch(`${BASE_URL}/${userId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Не удалось обновить пользователя");
    }

    return response.json();
}

type DeleteUserArgs = {
    token: string;
    userId: number;
};

export async function deleteUser({
    token,
    userId,
}: DeleteUserArgs): Promise<User> {
    const response = await fetch(`${BASE_URL}/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
        throw new Error("Не удалось удалить пользователя");
    }

    return response.json();
}

type CreateUserArgs = {
    token: string;
    data: UpdateUserInput;
};

export async function createUser({
    token,
    data,
}: CreateUserArgs): Promise<User> {
    const response = await fetch("https://dummyjson.com/users/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Не удалось создать пользователя");
    }

    return response.json();
}
