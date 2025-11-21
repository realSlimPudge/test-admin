"use client";

import {
    Table,
    TableHeader,
    TableBody,
    TableColumn,
    TableRow,
    TableCell,
    getKeyValue,
} from "@heroui/table";
import { Publication } from "../types";
import { Skeleton } from "@heroui/skeleton";

const columns = [
    { key: "id", name: "ID" },
    { key: "title", name: "Пост" },
    { key: "views", name: "Просмотры" },
    { key: "likes", name: "Лайки" },
    { key: "dislikes", name: "Дизлайки" },
];

type PublicationsTableProps = {
    posts: Publication[];
    isLoading?: boolean;
};

export function PublicationsTable({
    posts,
    isLoading = false,
}: PublicationsTableProps) {
    const prepared = posts.map((post) => ({
        ...post,
        likes: post.reactions.likes,
        dislikes: post.reactions.dislikes,
    }));

    return (
        <div className="overflow-x-auto">
            <Table
                aria-label="Таблица публикаций"
                shadow="none"
                className="min-w-[720px]"
            >
                <TableHeader columns={columns}>
                    {(column) => (
                        <TableColumn key={column.key}>
                            {column.name}
                        </TableColumn>
                    )}
                </TableHeader>
                <TableBody
                    items={prepared}
                    isLoading={isLoading}
                    loadingContent={<Skeleton className="h-full w-full" />}
                >
                    {(item) => (
                        <TableRow key={item.id}>
                            {(columnKey) => {
                                if (columnKey === "title") {
                                    return (
                                        <TableCell>
                                            <p className="font-semibold">
                                                {item.title}
                                            </p>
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
        </div>
    );
}
