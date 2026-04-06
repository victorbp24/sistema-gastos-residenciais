import { api } from "../api/api";
import type { Person } from "../types/person_types";

export const personService = {


    async getAllPersons(): Promise<Person[]> {
        const response = await api.get("/persons");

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

    async registerPerson(person: Omit<Person, "id">): Promise<Person> {
        const response = await api.post("/persons", person);

        const data = response.data;

        // Se já vier no padrão ApiResponse
        if (data?.data) {
            return data.data;
        }

        // Se vier objeto direto
        if (data && typeof data === "object") {
            return data as Person;
        }

        throw new Error("Resposta inesperada da API ao registrar pessoa");
    },

    async updatePerson(id: string, person: Omit<Person, "id">): Promise<Person> {
        const response = await api.put(`/persons/${id}`, person);

        const data = response.data;

        // Se já vier no padrão ApiResponse
        if (data?.data) {
            return data.data;
        }

        // Se vier objeto direto
        if (data && typeof data === "object") {
            return data as Person;
        }

        throw new Error("Resposta inesperada da API ao registrar pessoa");
    },

    async deletePerson(id: string): Promise<void> {
        await api.delete(`/persons/${id}`);
    }



};