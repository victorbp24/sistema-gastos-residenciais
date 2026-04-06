import axios from "axios";


export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

function getToken() {
    return localStorage.getItem("access_token");
}

function setToken(token: string) {
    localStorage.setItem("access_token", token);
}

// ===============================
// INTERCEPTOR DE REQUEST
// ===============================
api.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ===============================
// INTERCEPTOR DE RESPONSE
// ===============================
api.interceptors.response.use(
    (response) => {
        const { success, data, message } = response.data ?? {};

        // Login bem-sucedido: salva o token
        if (success && typeof data === "string") {
            setToken(data);
        }

        // API retornou success: false — trata como erro
        if (success === false) {
            return Promise.reject({
                message: message ?? "Erro desconhecido",
                response,
            });
        }

        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("access_token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);