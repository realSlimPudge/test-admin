"use client";

import { Input } from "@heroui/input";
import { ChangeEvent, ReactNode, useEffect, useMemo, useState } from "react";

type SearchInputProps = {
    placeholder?: string;
    delay?: number;
    onSearch: (value: string) => void;
    value?: string;
    onValueChange?: (value: string) => void;
    startContent?: ReactNode;
    initialValue?: string;
};

export function SearchInput({
    placeholder = "Поиск",
    delay = 400,
    onSearch,
    value,
    onValueChange,
    startContent,
    initialValue = "",
}: SearchInputProps) {
    const [internalValue, setInternalValue] = useState(initialValue);
    const currentValue = useMemo(
        () => (value !== undefined ? value : internalValue),
        [value, internalValue]
    );

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            onSearch(currentValue.trim());
        }, delay);

        return () => clearTimeout(timeoutId);
    }, [currentValue, delay, onSearch]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const newValue = event.target.value;
        if (value === undefined) {
            setInternalValue(newValue);
        }

        onValueChange?.(newValue);
    };

    return (
        <Input
            placeholder={placeholder}
            fullWidth
            value={currentValue}
            color="default"
            variant="faded"
            onChange={handleChange}
            startContent={
                startContent ?? <span className="text-gray-500">🔍</span>
            }
        />
    );
}
