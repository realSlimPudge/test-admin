import { AuthForm } from "@/modules/AuthForm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AuthPage() {
    const hasToken = (await cookies()).has("accessToken");
    if (hasToken) {
        redirect("/admins");
    }

    return (
        <section className="page-container flex justify-center items-center">
            <AuthForm />
        </section>
    );
}
