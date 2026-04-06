export interface Transaction {
    id: string;
    description: string;
    amount: number;
    transactionType: string;
    personId: string;
    categoryId: string;
    personName?: string;
    categoryName?: string;
}