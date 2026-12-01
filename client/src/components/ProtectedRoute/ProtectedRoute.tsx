import { useCurrentUser } from "../../context/CurrentUserContext";
import { Navigate } from "react-router-dom";


export function ProtectedRoute( { children }: { children: React.ReactNode } ) {

    const { currentUser, isLoading } = useCurrentUser();

    if (isLoading) {
        return <div>Cargando...</div>;
    }

    if (!currentUser) {
        return <Navigate to="/" replace state={{ openAuthModal: true }} />;
    }

    return  children
}