"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarRoutes } from "../routes";

export default function MobilePanelNav() {
    const pathname = usePathname();

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-default-200 px-4 py-2 flex items-center justify-around z-20">
            {sidebarRoutes.map((route) => {
                const isActive = pathname === route.href;
                return (
                    <Link
                        key={route.href}
                        href={route.href}
                        className={`flex flex-col items-center text-xs font-medium transition-colors ${
                            isActive ? "text-primary" : "text-gray-500"
                        }`}
                    >
                        <span className="text-xl">{route.icon}</span>
                        {route.label}
                    </Link>
                );
            })}
        </nav>
    );
}
