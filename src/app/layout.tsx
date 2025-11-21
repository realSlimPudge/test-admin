import type { Metadata } from "next";
import "./style/globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
    title: "admin panel",
    description: "admin panel",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru" className="light">
            <body className="antialiased">
                <Providers>
                    <main>{children}</main>
                </Providers>
            </body>
        </html>
    );
}
