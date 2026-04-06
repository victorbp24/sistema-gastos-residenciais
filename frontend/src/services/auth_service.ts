import { api } from "../api/api";
import type { ApiResponse } from "../types/api_types";
import type { LoginPayload, RegisterPayload, UserType } from "../types/auth_types";

// Serviço de autenticação
export const authService = {

    // Função de login
    async login(payload: LoginPayload): Promise<string> {
        const response = await api.post<ApiResponse<string>>("/auth/login", payload);

        // Se a API retornar success: false, trata como erro
        if (!response.data.success) {
            throw new Error(response.data.message);
        }

        return response.data.data; // JWT
    },

    // Função de registro
    async register(payload: RegisterPayload): Promise<string> {
        const response = await api.post<ApiResponse<null>>("/auth/register", payload);

        // Se a API retornar success: false, trata como erro
        if (!response.data.success) {
            throw new Error(response.data.message);
        }

        return response.data.message; // mensagem de sucesso
    },

    // Função para obter informações do usuário logado
    async getUserInfo(): Promise<UserType> {
        const response = await api.get<ApiResponse<UserType>>("/auth/me");
        return response.data.data;
    },

    // Função de logout
    logout() {
        localStorage.removeItem("access_token");
        window.location.href = "/login";
    },

    // Função para obter o token atual
    getToken(): string | null {
        return localStorage.getItem("access_token");
    },

    // Verifica se o usuário está autenticado
    isAuthenticated(): boolean {
        return !!localStorage.getItem("access_token");
    },
};