import { MeUpdateInput } from "../types";

type UpdateMeArgs = {
    token: string;
    userId: number;
    data: MeUpdateInput;
};

export async function updateMe({ token, userId, data }: UpdateMeArgs) {
    const response = await fetch(
        `https://dummyjson.com/auth/users/${userId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        }
    );

    if (!response.ok) {
        throw new Error("Не удалось обновить профиль");
    }

    return response.json();
}
