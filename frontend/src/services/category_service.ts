import { api } from "../api/api";
import type { Category } from "../types/category_types";

export const categoryService = {


    async getAllCategories(): Promise<Category[]> {
        const response = await api.get("/categories");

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

    async registerCategory(category: Omit<Category, "id">): Promise<Category> {
        const response = await api.post("/categories", category);

        const data = response.data;

        // Se já vier no padrão ApiResponse
        if (data?.data) {
            return data.data;
        }

        // Se vier objeto direto
        if (data && typeof data === "object") {
            return data as Category;
        }

        throw new Error("Resposta inesperada da API ao registrar categoria");
    },

    async updateCategory(id: string, category: Omit<Category, "id">): Promise<Category> {
        const response = await api.put(`/categories/${id}`, category);

        const data = response.data;

        // Se já vier no padrão ApiResponse
        if (data?.data) {
            return data.data;
        }

        // Se vier objeto direto
        if (data && typeof data === "object") {
            return data as Category;
        }

        throw new Error("Resposta inesperada da API ao registrar categoria");
    },

    async deleteCategory(id: string): Promise<void> {
        await api.delete(`/categories/${id}`);
    }



};