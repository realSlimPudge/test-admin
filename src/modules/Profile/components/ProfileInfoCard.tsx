"use client";

import Image from "next/image";
import { ProfileUser } from "../types";

type ProfileInfoCardProps = {
    user: ProfileUser;
};

export function ProfileInfoCard({ user }: ProfileInfoCardProps) {
    const fullName = `${user.firstName} ${user.lastName}`.trim();
    const birthDate = user.birthDate || "—";
    const role = user.role || "user";

    return (
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-4">
                <Image
                    src={user.image}
                    alt={user.firstName}
                    width={72}
                    height={72}
                    className="rounded-full object-cover"
                />
                <div className="flex flex-col">
                    <p className="text-xl font-semibold">{fullName}</p>
                    <p className="text-primary font-medium">@{user.username}</p>
                    <p className="text-sm text-gray-500">Роль: {role}</p>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex flex-col">
                    <span className="text-gray-500">Email</span>
                    <span className="font-medium">{user.email}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-gray-500">Дата рождения</span>
                    <span className="font-medium">{birthDate}</span>
                </div>
            </div>
        </div>
    );
}
