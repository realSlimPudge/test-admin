import Image from "next/image";
import Navbar from "./Navbar";
import UserMiniProfile from "./UserMiniProfile";

type User = {
    firstName: string;
    lastName: string;
    username: string;
    image: string;
    id: number;
};

export default function Sidebar({ user }: { user: User }) {
    return (
        <aside className="hidden lg:flex p-8 bg-white min-h-screen flex-col justify-between w-72 shadow-sm">
            <div className="space-y-10 flex justify-center flex-col items-center">
                <Image src="/BTX.svg" alt="BTX" width={100} height={20} />
                <Navbar />
            </div>
            <UserMiniProfile user={user} />
        </aside>
    );
}
