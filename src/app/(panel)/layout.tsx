import getCurrentUser from "@/lib/get-current-user";
import { requireAuth } from "@/modules/AuthForm/helpers/requireAuth";
import { MobilePanelHeader, MobilePanelNav, Sidebar } from "@/modules/Sidebar";

export default async function PanelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    await requireAuth();

    const user = await getCurrentUser();

    return (
        <div className="min-h-screen bg-[#F5F6FA] flex">
            <Sidebar user={user} />
            <div className="flex-1 flex flex-col min-h-screen relative">
                <MobilePanelHeader user={user} />
                <main className="flex-1 w-full px-4 overflow-y-auto bg-[#E6F1FE]">
                    {children}
                </main>
                <MobilePanelNav />
            </div>
        </div>
    );
}
