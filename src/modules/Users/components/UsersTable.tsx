"use client";

import { User } from "../types";
import { Chip } from "@heroui/chip";
import {
    Table,
    TableBody,
    TableCell,
    TableColumn,
    TableHeader,
    TableRow,
    getKeyValue,
} from "@heroui/table";
import {
    Dropdown,
    DropdownItem,
    DropdownMenu,
    DropdownTrigger,
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import { Skeleton } from "@heroui/skeleton";

const columns = [
    { key: "fullName", name: "Пользователь" },
    { key: "email", name: "Email" },
    { key: "birthDate", name: "Дата рождения" },
    { key: "gender", name: "Пол" },
    { key: "role", name: "Роль" },
    { key: "actions", name: "" },
];

type UsersTableProps = {
    users: User[];
    onEdit: (user: User) => void;
    onDelete: (user: User) => void;
    deletingUserId?: number | null;
    isLoading?: boolean;
};

export function UsersTable({
    users,
    onEdit,
    onDelete,
    deletingUserId,
    isLoading = false,
}: UsersTableProps) {
    const preparedUsers = users.map((user) => ({
        ...user,
        fullName: `${user.firstName} ${user.lastName} ${user.maidenName}`,
    }));

    return (
        <Table aria-label="Таблица пользователей" shadow="none">
            <TableHeader columns={columns}>
                {(column) => (
                    <TableColumn key={column.key}>{column.name}</TableColumn>
                )}
            </TableHeader>
            <TableBody
                items={preparedUsers}
                isLoading={isLoading}
                loadingContent={<Skeleton className="h-full w-full" />}
            >
                {(item) => (
                    <TableRow key={item.id}>
                        {(columnKey) => {
                            if (columnKey === "role") {
                                const color =
                                    item.role === "admin"
                                        ? "warning"
                                        : "default";
                                return (
                                    <TableCell>
                                        <Chip color={color} variant="flat">
                                            {item.role}
                                        </Chip>
                                    </TableCell>
                                );
                            }

                            if (columnKey === "email") {
                                return (
                                    <TableCell>
                                        <p className="text-blue-600">
                                            {item.email}
                                        </p>
                                    </TableCell>
                                );
                            }

                            if (columnKey === "actions") {
                                return (
                                    <TableCell className="flex justify-end">
                                        <Dropdown>
                                            <DropdownTrigger>
                                                <Button
                                                    size="sm"
                                                    variant="light"
                                                    className="min-w-[32px]"
                                                >
                                                    ⋯
                                                </Button>
                                            </DropdownTrigger>
                                            <DropdownMenu aria-label="Действия с пользователем">
                                                <DropdownItem
                                                    key="edit"
                                                    onPress={() => onEdit(item)}
                                                >
                                                    Редактировать
                                                </DropdownItem>
                                                <DropdownItem
                                                    key="delete"
                                                    className="text-danger"
                                                    color="danger"
                                                    isDisabled={
                                                        deletingUserId ===
                                                        item.id
                                                    }
                                                    onPress={() =>
                                                        onDelete(item)
                                                    }
                                                >
                                                    {deletingUserId === item.id
                                                        ? "Удаление..."
                                                        : "Удалить"}
                                                </DropdownItem>
                                            </DropdownMenu>
                                        </Dropdown>
                                    </TableCell>
                                );
                            }

                            return (
                                <TableCell>
                                    {getKeyValue(item, columnKey)}
                                </TableCell>
                            );
                        }}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
}
