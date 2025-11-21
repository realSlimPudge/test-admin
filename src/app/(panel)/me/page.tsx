import getCurrentUser from "@/lib/get-current-user";
import InfoWidget from "@/modules/Me/components/InfoWidget";
import { ProfileUpdateWidget } from "@/modules/Me/components/ProfileUpdateWidget";
import { MeUser } from "@/modules/Me/types";

export default async function MyProfilePage() {
    const user = (await getCurrentUser()) as MeUser | null;
    if (!user) return null;
    return (
        <div className="px-10 pt-14 space-y-6">
            <InfoWidget user={user} />
            <ProfileUpdateWidget user={user} />
        </div>
    );
}
