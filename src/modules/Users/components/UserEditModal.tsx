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
import { UpdateUserInput, User } from "../types";

type UserEditModalProps = {
    user: User | null;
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

const mapUserToForm = (user: User | null): UpdateUserInput =>
    user
        ? {
              firstName: user.firstName,
              lastName: user.lastName,
              maidenName: user.maidenName,
              email: user.email,
              birthDate: user.birthDate,
          }
        : defaultState;

export function UserEditModal({
    user,
    isOpen,
    isSubmitting,
    onClose,
    onSubmit,
}: UserEditModalProps) {
    const [form, setForm] = useState<UpdateUserInput>(() =>
        mapUserToForm(user)
    );

    const handleChange =
        (field: keyof UpdateUserInput) =>
        (event: ChangeEvent<HTMLInputElement>) => {
            setForm((prev) => ({ ...prev, [field]: event.target.value }));
        };

    const handleSave = () => {
        onSubmit(form);
    };

    const handleClose = () => {
        setForm(mapUserToForm(user));
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onOpenChange={(isOpenState) => {
                if (!isOpenState) handleClose();
            }}
            placement="center"
            className="p-15 "
            size="lg"
        >
            <ModalContent>
                {() => (
                    <>
                        <ModalHeader className="flex flex-col gap-1 text-4xl font-semibold text-center p-0 pb-10">
                            Редактировать пользователя
                        </ModalHeader>
                        <ModalBody className="space-y-4 p-0 pb-10">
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
                                value={form.birthDate}
                                onChange={handleChange("birthDate")}
                            />
                        </ModalBody>
                        <ModalFooter className="p-0">
                            <Button
                                fullWidth
                                color="primary"
                                onPress={handleSave}
                                isLoading={isSubmitting}
                            >
                                Сохранить
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
}
