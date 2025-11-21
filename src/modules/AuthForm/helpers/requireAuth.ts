import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function requireAuth() {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken");

    if (!token) {
        redirect("/auth");
    }

    return token.value;
}
