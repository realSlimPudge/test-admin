"use client";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import {
    Modal,
    ModalBody,
    ModalContent,
    ModalFooter,
    ModalHeader,
} from "@heroui/modal";
import { ChangeEvent, useState } from "react";
import { UpdateUserInput } from "../types";

type UserCreateModalProps = {
    isOpen: boolean;
    isSubmitting?: boolean;
    onClose: () => void;
    onSubmit: (data: UpdateUserInput) => void;
};

const defaultState: UpdateUserInput = {
    firstName: "",
    lastName: "",
    maidenName: "",
    email: "",
    birthDate: "",
};

export function UserCreateModal({
    isOpen,
    isSubmitting,
    onClose,
    onSubmit,
}: UserCreateModalProps) {
    const [form, setForm] = useState<UpdateUserInput>(defaultState);

    const handleChange =
        (field: keyof UpdateUserInput) =>
        (event: ChangeEvent<HTMLInputElement>) => {
            setForm((prev) => ({ ...prev, [field]: event.target.value }));
        };

    const handleSave = () => {
        onSubmit(form);
    };

    const handleClose = () => {
        setForm(defaultState);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            placement="center"
            onOpenChange={(open) => {
                if (!open) handleClose();
            }}
        >
            <ModalContent>
                {(closeHandler) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            Добавить пользователя
                        </ModalHeader>
                        <ModalBody className="space-y-4">
                            <Input
                                label="Имя"
                                value={form.firstName}
                                onChange={handleChange("firstName")}
                            />
                            <Input
                                label="Фамилия"
                                value={form.lastName}
                                onChange={handleChange("lastName")}
                            />
                            <Input
                                label="Отчество"
                                value={form.maidenName}
                                onChange={handleChange("maidenName")}
                            />
                            <Input
                                label="Email"
                                type="email"
                                value={form.email}
                                onChange={handleChange("email")}
                            />
                            <Input
                                label="Дата рождения"
                                type="date"
                                value={form.birthDate}
                                onChange={handleChange("birthDate")}
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button
                                variant="light"
                                onPress={() => {
                                    closeHandler();
                                    handleClose();
                                }}
                            >
                                Отмена
                            </Button>
                            <Button
                                color="primary"
                                onPress={handleSave}
                                isLoading={isSubmitting}
                            >
                                Добавить
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
}
