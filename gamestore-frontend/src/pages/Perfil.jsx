import { useState, useEffect } from "react";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import "../styles/Perfil.css";

function Perfil() {
  const { usuario, actualizarPerfil, logout, isAdmin } = useUser();
  const navigate = useNavigate();
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    foto: "",
    telefono: "",
    rut: "",
  });

  useEffect(() => {
    if (!usuario) {
      navigate("/login");
    } else {
      setFormData({
        nombre: usuario.nombre || "",
        email: usuario.email || "",
        foto: usuario.foto || "",
        telefono: usuario.telefono || "",
        rut: usuario.rut || "",
      });
    }
  }, [usuario, navigate]);

  if (!usuario) {
    return (
      <div className="perfil-pagina-vacia">
        <p>Cargando perfil...</p>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, foto: reader.result }));
        // Opcional: guardar inmediatamente la foto
        actualizarPerfil({ ...formData, foto: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGuardar = (e) => {
    e.preventDefault();
    actualizarPerfil(formData);
    setEditando(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="perfil-pagina">
      {/* Columna Izquierda */}
      <aside className="perfil-sidebar">
        <div className="perfil-avatar">
          <img src={formData.foto || "/avatar-default.png"} alt="Foto de perfil" />
          <label htmlFor="foto-upload" className="avatar-editar-overlay">
            <span>Cambiar Foto</span>
          </label>
          <input id="foto-upload" type="file" accept="image/*" onChange={handleFotoChange} />
        </div>
        <div className="sidebar-info">
          <h2>{formData.nombre}</h2>
          <p>{formData.email}</p>
          <span className="perfil-rol">{usuario.rol}</span>
        </div>
        <div className="sidebar-acciones">
          {isAdmin && <button className="btn btn-admin" onClick={() => navigate("/admin")}>Panel Admin</button>}
          <button className="btn btn-logout" onClick={handleLogout}>Cerrar Sesión</button>
        </div>
      </aside>

      {/* Contenido Principal Derecho */}
      <main className="perfil-contenido">
        <div className="contenido-header">
          <h1>Configuración del Perfil</h1>
          {!editando ? (
            <button className="btn btn-primario" onClick={() => setEditando(true)}>Editar Perfil</button>
          ) : (
            <button className="btn btn-secundario" onClick={() => setEditando(false)}>Cancelar</button>
          )}
        </div>

        {editando ? (
          <form onSubmit={handleGuardar} className="perfil-formulario">
            <div className="form-grid">
              <div className="grupo-formulario">
                <label htmlFor="nombre">Nombre Completo</label>
                <input id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} />
              </div>
              <div className="grupo-formulario">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" value={formData.email} disabled />
              </div>
              <div className="grupo-formulario">
                <label htmlFor="telefono">Teléfono</label>
                <input id="telefono" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="Añadir teléfono" />
              </div>
              <div className="grupo-formulario">
                <label htmlFor="rut">RUT</label>
                <input id="rut" name="rut" value={formData.rut} onChange={handleChange} placeholder="Añadir RUT" />
              </div>
            </div>
            <div className="formulario-acciones">
              <button type="submit" className="btn btn-primario">Guardar Cambios</button>
            </div>
          </form>
        ) : (
          <div className="perfil-vista-datos">
            <div className="dato-item">
              <label>Nombre Completo</label>
              <p>{usuario.nombre}</p>
            </div>
            <div className="dato-item">
              <label>Email</label>
              <p>{usuario.email}</p>
            </div>
            <div className="dato-item">
              <label>Teléfono</label>
              <p>{usuario.telefono || "No especificado"}</p>
            </div>
            <div className="dato-item">
              <label>RUT</label>
              <p>{usuario.rut || "No especificado"}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Perfil;