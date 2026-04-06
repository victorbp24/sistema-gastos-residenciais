import type { ButtonProps } from "../types/props/button_props";



// Componente de botão reutilizável, com suporte para variantes e estado de carregamento.
export default function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    loading = false,
    className = "",
}: ButtonProps) { // Desestruturação das props com valores padrão para type, variant, loading e className

    const baseStyles =
        "cursor-pointer w-full py-2 rounded-xl transition-colors flex items-center justify-center";

    const variants = {
        primary: "bg-blue-500 text-white hover:bg-blue-600",
        secondary: "bg-gray-500 text-white hover:bg-gray-600",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={loading}
            className={`${baseStyles} ${variants[variant]} ${loading ? "opacity-70 cursor-not-allowed" : ""} ${className}`}
        >
            {loading ? (
                <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Carregando...
                </span>
            ) : (
                children
            )}
        </button>
    );
}