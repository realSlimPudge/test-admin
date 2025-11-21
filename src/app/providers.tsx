"use client";

//tanstack-query, devtools и heroui provider

import { HeroUIProvider } from "@heroui/react";
import {
    dehydrate,
    HydrationBoundary,
    QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { getQueryClient } from "./get-query-client";

export function Providers({ children }: { children: React.ReactNode }) {
    const queryClient = getQueryClient();
    return (
        <QueryClientProvider client={queryClient}>
            <HydrationBoundary state={dehydrate(queryClient)}>
                <HeroUIProvider>{children}</HeroUIProvider>
            </HydrationBoundary>

            <ReactQueryDevtools />
        </QueryClientProvider>
    );
}
