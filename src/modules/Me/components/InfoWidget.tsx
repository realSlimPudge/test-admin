import { Chip } from "@heroui/chip";
import Image from "next/image";
import { MeUser } from "../types";

export default function InfoWidget({ user }: { user: MeUser }) {
    return (
        <div className="bg-white w-full p-10 shadow-md rounded-4xl">
            <div className="flex gap-10">
                <div>
                    <Image
                        className="rounded-full object-cover"
                        src={user.image}
                        alt={user.firstName}
                        width={160}
                        height={160}
                    />
                </div>
                <div className="flex flex-col justify-between">
                    <Chip
                        color={user.role === "admin" ? "warning" : "default"}
                        className="mb-2"
                    >
                        {user.role}
                    </Chip>
                    <p className="text-4xl font-semibold">
                        {user.firstName} {user.lastName} {user.maidenName}
                    </p>
                    <p className="text-[#006FEE] ">{user.email}</p>
                    <p>{user.birthDate}</p>
                </div>
            </div>
        </div>
    );
}
