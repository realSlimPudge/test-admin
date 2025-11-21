"use client";

import { ExitIcon } from "@/ui/icons";
import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";
import { useLogout } from "@/modules/AuthForm";

type User = {
    firstName: string;
    lastName: string;
    username: string;
    image: string;
    id: number;
};

export default function UserMiniProfile({ user }: { user: User }) {
    const logout = useLogout();

    return (
        <div className="bg-[#E6F1FE] rounded-xl p-3 space-y-5">
            <Link className="flex gap-x-2" href={"/me"}>
                <div>
                    <Image
                        className="rounded-full object-cover"
                        src={user.image}
                        alt={user.firstName}
                        width={40}
                        height={40}
                    />
                </div>
                <div className="text-sm">
                    <p>
                        {user.firstName} {user.lastName}
                    </p>
                    <p className="text-[#006FEE]">{user.username}</p>
                </div>
            </Link>
            <div>
                <Button
                    fullWidth
                    variant="light"
                    color="primary"
                    startContent={<ExitIcon />}
                    size="md"
                    radius="lg"
                    onPress={logout}
                >
                    Выход
                </Button>
            </div>
        </div>
    );
}
