"use client";
import { Button, ButtonGroup } from "@heroui/button";
import { useMemo } from "react";

type PaginationControlsProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    maxButtons?: number;
};

export function PaginationControls({
    page,
    totalPages,
    onPageChange,
    maxButtons = 3,
}: PaginationControlsProps) {
    const visiblePages = useMemo(() => {
        if (!totalPages) return [];

        let start = Math.max(1, page - 1);
        let end = start + maxButtons - 1;

        if (end > totalPages) {
            end = totalPages;
            start = Math.max(1, end - maxButtons + 1);
        }

        const pages: number[] = [];
        for (let current = start; current <= end; current++) {
            pages.push(current);
        }

        return pages;
    }, [page, totalPages, maxButtons]);

    const goToPrevious = () => {
        onPageChange(Math.max(1, page - 1));
    };

    const goToNext = () => {
        onPageChange(Math.min(totalPages, page + 1));
    };

    return (
        <ButtonGroup color="primary" variant="bordered">
            <Button
                isDisabled={page === 1}
                onPress={goToPrevious}
                variant="bordered"
                startContent={<span>{"<"}</span>}
                color="primary"
                size="md"
                className="h-10 w-[52px] min-w-[52px]"
            />
            {visiblePages.map((pageNumber) => (
                <Button
                    key={pageNumber}
                    color="primary"
                    variant={pageNumber === page ? "solid" : "bordered"}
                    className="h-10 w-10 min-w-10 p-0"
                    onPress={() => onPageChange(pageNumber)}
                    size="md"
                >
                    {pageNumber}
                </Button>
            ))}

            <Button
                isDisabled={!totalPages || page === totalPages}
                onPress={goToNext}
                startContent={<span>{">"}</span>}
                size="md"
                className="h-10 w-[52px] min-w-[52px]"
            />
        </ButtonGroup>
    );
}
