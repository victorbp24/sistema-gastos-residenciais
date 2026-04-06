
// Tipos de resposta genérica da API
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

