import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "../contexts/UserContext";

const RutaProtegida = ({ children, rolRequerido }) => {
  const { isAuthenticated, isAdmin, loading } = useUser();
  const location = useLocation();

  if (loading) {
    // Muestra un mensaje de carga mientras se verifica la autenticación
    return <div>Cargando...</div>;
  }

  if (!isAuthenticated) {
    // Si el usuario no está autenticado, lo redirige a la página de acceso requerido.
    // Se guarda la página que intentaba visitar para redirigirlo allí después del login.
    return <Navigate to="/acceso-requerido" state={{ from: location }} replace />;
  }

  if (rolRequerido === "admin" && !isAdmin) {
    // Si se requiere ser admin pero el usuario no lo es, se le redirige a la página de inicio.
    return <Navigate to="/" replace />;
  }

  // Si todas las comprobaciones son exitosas, muestra la página solicitada.
  return children;
};

export default RutaProtegida;