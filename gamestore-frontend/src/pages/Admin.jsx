import { useState } from "react";
import { useUser } from "../contexts/UserContext";
import { useJuego } from "../contexts/ContextoJuego";
import FormularioJuego from "../components/FormularioJuego";
import "../styles/Admin.css";

const Admin = () => {
  const [vista, setVista] = useState("juegos");
  const { usuarios, eliminarUsuario } = useUser();
  const { juegos, eliminarJuego } = useJuego();

  const [mostrandoFormulario, setMostrandoFormulario] = useState(false);
  const [juegoAEditar, setJuegoAEditar] = useState(null);

  const handleAgregarClick = () => {
    setJuegoAEditar(null);
    setMostrandoFormulario(true);
  };

  const handleEditarClick = (juego) => {
    setJuegoAEditar(juego);
    setMostrandoFormulario(true);
  };

  const handleEliminarJuego = (idJuego) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este juego?")) {
      eliminarJuego(idJuego);
    }
  };

  const alTerminarFormulario = () => {
    setMostrandoFormulario(false);
    setJuegoAEditar(null);
  };

  const handleEliminarUsuario = (idUsuario) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este usuario?")) {
      eliminarUsuario(idUsuario);
    }
  };

  return (
    <div className="admin-panel">
      <aside className="admin-menu">
        <h2>Panel de Admin</h2>
        <button onClick={() => setVista("juegos")} className={vista === 'juegos' ? 'active' : ''}>
          Gestionar Juegos
        </button>
        <button onClick={() => setVista("usuarios")} className={vista === 'usuarios' ? 'active' : ''}>
          Gestionar Usuarios
        </button>
      </aside>
      <main className="admin-contenido">
        {vista === "usuarios" && (
          <div className="gestion-usuarios">
            <h3>Usuarios Registrados</h3>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>{usuario.id}</td>
                    <td>{usuario.nombre || 'N/A'}</td>
                    <td>{usuario.email}</td>
                    <td>{usuario.rol}</td>
                    <td className="acciones">
                      {usuario.rol !== 'admin' && (
                        <button 
                          onClick={() => handleEliminarUsuario(usuario.id)} 
                          className="btn-eliminar"
                        >
                          Eliminar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {vista === "juegos" && (
          <div className="gestion-juegos">
            {mostrandoFormulario ? (
              <FormularioJuego 
                juegoAEditar={juegoAEditar}
                alTerminar={alTerminarFormulario}
              />
            ) : (
              <>
                <h3>Gestión de Juegos</h3>
                <button onClick={handleAgregarClick} className="btn-agregar">
                  + Agregar Nuevo Juego
                </button>
                <table>
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Categoría</th>
                      <th>Precio</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {juegos.map((juego) => (
                      <tr key={juego.id}>
                        <td>{juego.nombre}</td>
                        <td>{juego.categoria}</td>
                        <td>${juego.precio.toLocaleString('es-CL')}</td>
                        <td className="acciones">
                          <button onClick={() => handleEditarClick(juego)} className="btn-editar">Editar</button>
                          <button onClick={() => handleEliminarJuego(juego.id)} className="btn-eliminar">Eliminar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;