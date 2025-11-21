"use client";
import { useStoredTokens } from "@/modules/AuthForm";
import { PageHeader } from "@/modules/Page/components/PageHeader";
import { PaginationControls } from "@/modules/Table/components/PaginationControls";
import { PageSizeSelect } from "@/modules/Table/components/PageSizeSelect";
import { SearchInput } from "@/modules/Search/components/SearchInput";
import { UsersTable } from "@/modules/Users/components/UsersTable";
import { UserEditModal } from "@/modules/Users/components/UserEditModal";
import { UserCreateModal } from "@/modules/Users/components/UserCreateModal";
import { useUsersQuery } from "@/modules/Users/hooks/useUsersQuery";
import {
    useDeleteUserMutation,
    useUpdateUserMutation,
    useCreateUserMutation,
} from "@/modules/Users/hooks/useUserMutations";
import { UpdateUserInput, User } from "@/modules/Users/types";
import { Button } from "@heroui/button";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";

export default function UsersPage() {
    const [limit, setLimit] = useState(12);
    const [page, setPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [deletingUserId, setDeletingUserId] = useState<number | null>(null);
    const [searchInput, setSearchInput] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    const { accessToken } = useStoredTokens();
    const queryClient = useQueryClient();

    const { data, isLoading, isFetching, isError } = useUsersQuery({
        token: accessToken,
        page,
        limit,
        search: searchQuery,
    });

    const invalidateUsers = () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
    };

    const closeEditModal = () => {
        setSelectedUser(null);
        setIsEditOpen(false);
    };

    const deleteUserMutation = useDeleteUserMutation({
        token: accessToken,
        onSuccess: invalidateUsers,
    });

    const updateUserMutation = useUpdateUserMutation({
        token: accessToken,
        onSuccess: () => {
            invalidateUsers();
            closeEditModal();
        },
    });

    const createUserMutation = useCreateUserMutation({
        token: accessToken,
        onSuccess: () => {
            invalidateUsers();
            setIsCreateOpen(false);
        },
    });

    const handleEdit = (user: User) => {
        setSelectedUser(user);
        setIsEditOpen(true);
    };

    const handleDelete = (user: User) => {
        setDeletingUserId(user.id);
        deleteUserMutation.mutate(user.id, {
            onSettled: () => setDeletingUserId(null),
        });
    };

    const handleSubmitEdit = (values: UpdateUserInput) => {
        if (!selectedUser) return;
        updateUserMutation.mutate({ userId: selectedUser.id, data: values });
    };

    const handleCreateUser = (values: UpdateUserInput) => {
        createUserMutation.mutate(values);
    };

    const handleSearch = useCallback(
        (value: string) => {
            setSearchQuery(value);
            setPage(1);
        },
        [setPage, setSearchQuery]
    );

    const isSearchMode = searchQuery.trim().length > 0;

    const totalPages = useMemo(() => {
        if (!data) return 0;
        if (isSearchMode) return data.users.length ? 1 : 0;
        return Math.ceil(data.total / limit);
    }, [data, limit, isSearchMode]);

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
                title="Пользователи"
                description="Управление пользователями системы"
                action={
                    <Button
                        size="lg"
                        color="primary"
                        radius="md"
                        startContent={<span>+</span>}
                        onPress={() => setIsCreateOpen(true)}
                    >
                        Добавить пользователя
                    </Button>
                }
            />

            <div className="h-full space-y-5 mt-5">
                {" "}
                <div className="w-1/2">
                    <SearchInput
                        placeholder="Поиск по имени"
                        value={searchInput}
                        onValueChange={setSearchInput}
                        onSearch={handleSearch}
                    />
                </div>{" "}
                <UsersTable
                    users={data?.users ?? []}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    deletingUserId={deletingUserId}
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
                        className="w-24"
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
            <UserEditModal
                key={selectedUser?.id ?? "blank"}
                user={selectedUser}
                isOpen={isEditOpen}
                isSubmitting={updateUserMutation.isPending}
                onClose={closeEditModal}
                onSubmit={handleSubmitEdit}
            />
            <UserCreateModal
                key={isCreateOpen ? "open" : "closed"}
                isOpen={isCreateOpen}
                isSubmitting={createUserMutation.isPending}
                onClose={() => setIsCreateOpen(false)}
                onSubmit={handleCreateUser}
            />
        </section>
    );
}
