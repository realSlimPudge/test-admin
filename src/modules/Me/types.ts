export type MeUser = {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    username: string;
    email: string;
    image: string;
    role: string;
    birthDate: string;
};

export type MeUpdateInput = {
    firstName: string;
    email: string;
    birthDate: string;
    role: string;
};
