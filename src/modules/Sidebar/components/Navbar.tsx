"use client";

import { Button } from "@heroui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarRoutes } from "../routes";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col w-56 gap-y-4">
            {sidebarRoutes.map((route) => (
                <Button
                    as={Link}
                    href={route.href}
                    key={route.href}
                    variant="light"
                    color={pathname === route.href ? "primary" : "default"}
                    size="md"
                    radius="lg"
                    startContent={route.icon}
                    className="flex justify-start"
                >
                    {route.label}
                </Button>
            ))}
        </nav>
    );
}
