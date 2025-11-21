"use client";

import Image from "next/image";
import { Button } from "@heroui/button";
import { ExitIcon } from "@/ui/icons";
import Link from "next/link";
import { useLogout } from "@/modules/AuthForm";

type MobilePanelHeaderProps = {
    user: {
        firstName: string;
        lastName: string;
        username: string;
        image: string;
    };
};

export default function MobilePanelHeader({ user }: MobilePanelHeaderProps) {
    const logout = useLogout();

    return (
        <header className="lg:hidden sticky top-0 z-20 w-full bg-white border-b border-default-200 px-4 py-3 flex items-center justify-between">
            <Image src="/BTX.svg" alt="BTX" width={80} height={20} />
            <div className="flex items-center gap-3">
                <Link href={"/me"} className="text-right text-sm leading-tight">
                    <p className="font-semibold">
                        {user.firstName} {user.lastName}
                    </p>
                    <p className="text-primary font-medium">@{user.username}</p>
                </Link>
                <Image
                    src={user.image}
                    alt={user.firstName}
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                />
                <Button
                    variant="light"
                    color="primary"
                    isIconOnly
                    aria-label="Выйти"
                    className="ml-1"
                    onPress={logout}
                >
                    <ExitIcon />
                </Button>
            </div>
        </header>
    );
}
