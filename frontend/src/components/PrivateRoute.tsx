import { Navigate, Outlet } from "react-router-dom";
import { authService } from "../services/auth_service";

/*
    Componente de rota privada, que verifica se o usuário está autenticado antes de renderizar a rota protegida.
    Se o usuário não estiver autenticado, é redirecionado para a página de login.
*/
export function PrivateRoute() {
    if (!authService.isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}