"use client";
import { ReactNode } from "react";

type PageHeaderProps = {
    title: string;
    description?: string;
    action?: ReactNode;
};

export function PageHeader({ title, description, action }: PageHeaderProps) {
    return (
        <div className="flex items-start justify-between">
            <div className="space-y-2">
                <h1 className="text-4xl font-semibold">{title}</h1>
                {description ? (
                    <p className="text-lg font-normal text-gray-500">
                        {description}
                    </p>
                ) : null}
            </div>
            {action ? <div>{action}</div> : null}
        </div>
    );
}
