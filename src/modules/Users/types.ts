export type User = {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    email: string;
    birthDate: string;
    gender: string;
    role: string;
};

export type UsersResponse = {
    users: User[];
    total: number;
    skip: number;
    limit: number;
};

export type UpdateUserInput = Pick<
    User,
    "firstName" | "lastName" | "maidenName" | "email" | "birthDate"
>;

export type CreateUserInput = UpdateUserInput;
