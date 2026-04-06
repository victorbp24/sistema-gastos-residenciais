
// Payload para login
export interface LoginPayload {
    email: string;
    password: string;
}


// Payload para registro
export type RegisterPayload = {
    name: string;
    email: string;
    password: string;
};

export type UserType = {
    id: string;
    name: string;
    email: string;
    totalPersons: number;
    totalTransactions: number;
    totalCategories: number;
}