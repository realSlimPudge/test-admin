"use client";
import { Select, SelectItem, SelectProps } from "@heroui/select";
import { useMemo } from "react";

type PageSizeSelectProps = Omit<
    SelectProps,
    "children" | "selectedKeys" | "onChange"
> & {
    value: number;
    options?: number[];
    onValueChange: (value: number) => void;
};

const defaultOptions = [4, 6, 8, 10, 12];

export function PageSizeSelect({
    value,
    options = defaultOptions,
    onValueChange,
    ...selectProps
}: PageSizeSelectProps) {
    const selectedKey = useMemo(() => String(value), [value]);
    const selectedKeys = useMemo(() => new Set([selectedKey]), [selectedKey]);

    return (
        <Select
            aria-label="Количество элементов на странице"
            selectedKeys={selectedKeys}
            {...selectProps}
            onSelectionChange={(keys) => {
                const first = Array.from(keys)[0];
                if (!first) return;
                onValueChange(Number(first));
            }}
            renderValue={(items) => {
                if (!items || items.length === 0) {
                    return <span>{selectedKey}</span>;
                }
                return items.map((item) => item.textValue).join(", ");
            }}
        >
            {options.map((option) => (
                <SelectItem key={String(option)} textValue={String(option)}>
                    {option}
                </SelectItem>
            ))}
        </Select>
    );
}
