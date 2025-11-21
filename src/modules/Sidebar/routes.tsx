import { CrownIcon, PublishIcon, UserIcon } from "@/ui/icons";

export const sidebarRoutes = [
    { href: "/publications", label: "Публикации", icon: <PublishIcon /> },
    {
        href: "/admins",
        label: "Администраторы",
        icon: <CrownIcon />,
    },
    { href: "/users", label: "Пользователи", icon: <UserIcon /> },
];
