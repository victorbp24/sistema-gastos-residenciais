export const validators = {
    required(value: string, fieldName: string): string | null {
        if (!value || !value.trim()) {
            return `${fieldName} é obrigatório`;
        }
        return null;
    },

    email(value: string): string | null {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(value)) {
            return "Email inválido";
        }
        return null;
    },

    minLength(value: string, length: number, fieldName: string): string | null {
        if (value.length < length) {
            return `${fieldName} deve ter pelo menos ${length} caracteres`;
        }
        return null;
    },
};