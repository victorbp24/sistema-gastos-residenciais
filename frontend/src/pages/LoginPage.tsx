import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TestDetails from "../components/TestDetails";
import Button from "../components/Button";
import toast from "react-hot-toast";
import { authService } from "../services/auth_service";
import { validators } from "../validators/validators";

export default function LoginPage() {

    useEffect
        (() => {
            if (authService.isAuthenticated()) {
                navigate("/dashboard");
            }
        }, []);

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = () => {
        navigate("/register");
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const emailError =
            validators.required(email, "Email") ||
            validators.email(email);

        if (emailError) return toast.error(emailError);

        const passwordError =
            validators.required(password, "Senha") ||
            validators.minLength(password, 6, "Senha");

        if (passwordError) return toast.error(passwordError);

        try {
            setIsLoading(true);

            const token = await authService.login({ email, password });

            localStorage.setItem("access_token", token);

            toast.success("Login realizado com sucesso");
            navigate("/dashboard");
        } catch (error: any) {
            toast.error(error.message || "Erro ao fazer login");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* Coluna da explicação */}
            <TestDetails />


            {/* Coluna do formulário */}
            <div className="flex-1 p-12 flex items-center justify-center">
                <form onSubmit={handleSubmit} className="w-full max-w-sm p-6 rounded-xl shadow-md bg-white">
                    <h1 className="text-2xl font-bold mb-6 text-center">Entrar</h1>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite seu email"
                            className="w-full px-3 py-2 border border-gray-700 rounded-xl focus:outline-none focus:ring focus:border-blue-300"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            Senha
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Digite sua senha"
                            className="w-full px-3 py-2 border border-gray-700 rounded-xl focus:outline-none focus:ring focus:border-blue-300"
                        />
                    </div>
                    <Button
                        type="submit"
                        variant="primary"
                        loading={isLoading}
                    >
                        Entrar
                    </Button>

                    <Button
                        onClick={handleRegister}
                        variant="secondary"
                        className="mt-2"
                    >
                        Criar Conta
                    </Button>
                </form>
            </div>
        </div>
    );
}