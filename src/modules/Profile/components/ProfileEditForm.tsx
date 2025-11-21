"use client";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { ProfileUser } from "../types";

type ProfileEditFormProps = {
    user: ProfileUser;
    onSubmit?: (data: ProfileUser) => void;
};

export function ProfileEditForm({ user, onSubmit }: ProfileEditFormProps) {
    const [form, setForm] = useState<ProfileUser>(user);

    const roleKeys = useMemo(() => new Set([form.role || "user"]), [form.role]);

    const handleInputChange =
        (field: keyof ProfileUser) =>
        (event: ChangeEvent<HTMLInputElement>) => {
            setForm((prev) => ({ ...prev, [field]: event.target.value }));
        };

    const handleRoleChange = (keys: Set<string>) => {
        const value = Array.from(keys)[0];
        setForm((prev) => ({ ...prev, role: value }));
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        onSubmit?.(form);
    };

    return (
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Имя"
                        value={form.firstName}
                        onChange={handleInputChange("firstName")}
                    />
                    <Input
                        label="Фамилия"
                        value={form.lastName}
                        onChange={handleInputChange("lastName")}
                    />
                </div>
                <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={handleInputChange("email")}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Дата рождения"
                        type="date"
                        value={form.birthDate || ""}
                        onChange={handleInputChange("birthDate")}
                    />
                    <Select
                        label="Роль"
                        selectedKeys={roleKeys}
                        onSelectionChange={(keys) => handleRoleChange(keys as Set<string>)}
                    >
                        <SelectItem key="user">User</SelectItem>
                        <SelectItem key="admin">Admin</SelectItem>
                        <SelectItem key="editor">Editor</SelectItem>
                    </Select>
                </div>
                <div className="flex justify-end">
                    <Button type="submit" color="primary">
                        Сохранить изменения
                    </Button>
                </div>
            </form>
        </div>
    );
}
