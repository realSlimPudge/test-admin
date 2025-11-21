"use client";
import { useStoredTokens } from "@/modules/AuthForm";
import { PageHeader } from "@/modules/Page/components/PageHeader";
import { PaginationControls } from "@/modules/Table/components/PaginationControls";
import { PageSizeSelect } from "@/modules/Table/components/PageSizeSelect";
import { SearchInput } from "@/modules/Search/components/SearchInput";
import { PublicationsTable } from "@/modules/Publications/components/PublicationsTable";
import { usePublicationsQuery } from "@/modules/Publications/hooks/usePublicationsQuery";
import { Button } from "@heroui/button";
import { useCallback, useMemo, useState } from "react";

export default function PublicationsPage() {
    const [limit, setLimit] = useState(12);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    const { accessToken } = useStoredTokens();

    const { data, isLoading, isFetching, isError } = usePublicationsQuery({
        token: accessToken,
        page,
        limit,
        search: searchQuery,
    });

    const isSearchMode = searchQuery.trim().length > 0;

    const totalPages = useMemo(() => {
        if (!data) return 0;
        if (isSearchMode) return data.posts.length ? 1 : 0;
        return Math.ceil(data.total / limit);
    }, [data, limit, isSearchMode]);

    const handleSearch = useCallback((value: string) => {
        setSearchQuery(value);
        setPage(1);
    }, []);

    const handlePageSizeChange = useCallback((size: number) => {
        setLimit(size);
        setPage(1);
    }, []);

    const isTableLoading = !accessToken || isLoading || isFetching;

    if (isError) {
        return <div>Ошибка загрузки</div>;
    }

    return (
        <section className="w-full h-screen flex flex-col justify-between pb-10 pt-14 px-10">
            <PageHeader
                title="Публикации"
                description="Управление публикациями пользователей"
            />
            <div className="h-full space-y-5 mt-5">
                <div className="w-1/2">
                    {" "}
                    <SearchInput
                        placeholder="Поиск по публикациям"
                        value={searchInput}
                        onValueChange={setSearchInput}
                        onSearch={handleSearch}
                    />
                </div>
                <PublicationsTable
                    posts={data?.posts ?? []}
                    isLoading={isTableLoading}
                />
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-x-3">
                    <p className="text-gray-600 text-sm">
                        Показывать на странице
                    </p>
                    <PageSizeSelect
                        color="primary"
                        size="sm"
                        className="w-full sm:w-24"
                        value={limit}
                        onValueChange={handlePageSizeChange}
                    />
                </div>
                <PaginationControls
                    page={page}
                    totalPages={totalPages}
                    onPageChange={(nextPage) => {
                        if (isSearchMode) return;
                        setPage(nextPage);
                    }}
                />
            </div>
        </section>
    );
}
