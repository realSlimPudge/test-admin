"use client";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Image from "next/image";
import { SubmitHandler, useForm } from "react-hook-form";
import { useLoginMutation } from "../api/login";
import { LoginArgs } from "../types/types";
import { useAuthStore } from "../store/auth-store";
import { useRouter } from "next/navigation";

export default function AuthForm() {
    const { register, handleSubmit } = useForm<LoginArgs>();
    const { mutateAsync: login, isPending } = useLoginMutation();
    const setAuth = useAuthStore((state) => state.setAuth);
    const router = useRouter();

    const submit: SubmitHandler<LoginArgs> = async (data) => {
        try {
            const payload = await login({
                username: data.username,
                password: data.password,
            });
            setAuth(payload);
            router.push("/admins");
        } catch (error) {
            console.error("Login request failed", error);
        }
    };

    return (
        <div className="bg-white p-[60px] rounded-4xl">
            <form className="space-y-10" onSubmit={handleSubmit(submit)}>
                <div className="w-full flex items-center justify-center">
                    <Image src={"/BTX.svg"} alt="BTX" width={100} height={20} />
                </div>
                <div className="space-y-5 text-center">
                    <h1 className="font-semibold text-4xl">
                        Панель администратора
                    </h1>{" "}
                    <p className="font-normal text-medium">
                        Войдите в систему для продолжения
                    </p>
                </div>
                <div className="space-y-7">
                    {" "}
                    <Input
                        {...register("username", { required: true })}
                        labelPlacement="outside-top"
                        label="Имя пользователя"
                        placeholder="Имя"
                        className="bg-white"
                    />
                    <Input
                        {...register("password", { required: true })}
                        labelPlacement="outside-top"
                        label="Пароль"
                        placeholder="Пароль"
                        className="bg-white"
                    />
                </div>
                <Button
                    type="submit"
                    color="primary"
                    className="w-full"
                    isLoading={isPending}
                >
                    Войти
                </Button>
            </form>
        </div>
    );
}
