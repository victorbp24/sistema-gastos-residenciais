import { api } from "../api/api";
import type { Transaction } from "../types/transaction_types";

export const transactionService = {

    async getAllTransactions(): Promise<Transaction[]> {
        const response = await api.get("/transactions");


        const data = response.data;

        console.log("RESPOSTA:", data);
        if (Array.isArray(data)) {
            return data;
        }
        if (Array.isArray(data?.data)) {
            return data.data;
        }

        return [];
    },

    async registerTransaction(transaction: Omit<Transaction, "id">): Promise<Transaction> {
        const response = await api.post("/transactions", transaction);
        return response.data;
    },

    async updateTransaction(id: string, transaction: Omit<Transaction, "id">): Promise<Transaction> {
        const response = await api.put(`/transactions/${id}`, transaction);
        return response.data;
    },

    async deleteTransaction(id: string): Promise<void> {
        await api.delete(`/transactions/${id}`);
    }
}