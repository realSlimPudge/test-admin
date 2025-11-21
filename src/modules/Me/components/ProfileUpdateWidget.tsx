"use client";

import { useStoredTokens } from "@/modules/AuthForm";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { useMutation } from "@tanstack/react-query";
import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { updateMe } from "../api/update-me";
import { MeUpdateInput, MeUser } from "../types";

type ProfileUpdateWidgetProps = {
    user: MeUser;
};

const ROLES = [
    { key: "user", label: "User" },
    { key: "admin", label: "Admin" },
    { key: "moderator", label: "Moderator" },
];

const normalizeBirthDate = (value: string) => (value ? value.slice(0, 10) : "");

export function ProfileUpdateWidget({ user }: ProfileUpdateWidgetProps) {
    const { accessToken } = useStoredTokens();
    const [form, setForm] = useState<MeUpdateInput>({
        firstName: user.firstName,
        email: user.email,
        birthDate: normalizeBirthDate(user.birthDate),
        role: user.role || "user",
    });
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const roleKeys = useMemo(() => new Set([form.role || "user"]), [form.role]);

    const mutation = useMutation({
        mutationFn: async (payload: MeUpdateInput) => {
            if (!accessToken) {
                throw new Error("Нет токена доступа");
            }
            return updateMe({
                token: accessToken,
                userId: user.id,
                data: payload,
            });
        },
        onSuccess: () => setStatus("success"),
        onError: () => setStatus("error"),
    });

    const handleChange =
        (field: keyof MeUpdateInput) =>
        (event: ChangeEvent<HTMLInputElement>) => {
            setStatus("idle");
            setForm((prev) => ({ ...prev, [field]: event.target.value }));
        };

    const handleRoleChange = (keys: Set<string>) => {
        setStatus("idle");
        const value = Array.from(keys)[0] || "user";
        setForm((prev) => ({ ...prev, role: value }));
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setStatus("idle");
        mutation.mutate(form);
    };

    const isDisabled = mutation.isPending || !accessToken;

    return (
        <div className="bg-white w-full p-10 shadow-md rounded-4xl space-y-5">
            <div className="flex flex-col gap-1 mb-6">
                <p className="text-2xl font-semibold">Личные данные</p>
            </div>
            <form className="space-y-5 w-3/4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Имя"
                        labelPlacement="outside-top"
                        value={form.firstName}
                        onChange={handleChange("firstName")}
                    />
                    <Input
                        label="Email"
                        labelPlacement="outside-top"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        labelPlacement="outside-top"
                        label="Дата рождения"
                        value={form.birthDate}
                        onChange={handleChange("birthDate")}
                    />
                    <Select
                        label="Роль"
                        labelPlacement="outside"
                        selectedKeys={roleKeys}
                        onSelectionChange={(keys) =>
                            handleRoleChange(keys as Set<string>)
                        }
                    >
                        {ROLES.map(({ key, label }) => (
                            <SelectItem key={key}>{label}</SelectItem>
                        ))}
                    </Select>
                </div>
                <div className="mt-10">
                    <Button
                        type="submit"
                        color="primary"
                        className="ml-auto"
                        isLoading={mutation.isPending}
                        isDisabled={isDisabled}
                    >
                        Сохранить изменения
                    </Button>
                </div>
            </form>
        </div>
    );
}
