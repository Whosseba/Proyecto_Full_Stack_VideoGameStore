import { createContext, useState, useContext, useEffect } from "react";

const UserContext = createContext();

const ProveedorUsuario = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const usuariosGuardados = localStorage.getItem("usuarios");
    if (usuariosGuardados) {
      setUsuarios(JSON.parse(usuariosGuardados));
    } else {
      const admin = {
        id: 1,
        nombre: "Admin",
        email: "admin@gamestore.com",
        password: "admin", 
        rol: "admin",
      };
      setUsuarios([admin]);
      localStorage.setItem("usuarios", JSON.stringify([admin]));
    }

    const usuarioLogueado = localStorage.getItem("usuario");
    if (usuarioLogueado) {
      setUsuario(JSON.parse(usuarioLogueado));
    }
  }, []);

  const login = (email, password) => {
    const usuarioEncontrado = usuarios.find(
      (u) => u.email === email && u.password === password
    );
    if (usuarioEncontrado) {
      setUsuario(usuarioEncontrado);
      localStorage.setItem("usuario", JSON.stringify(usuarioEncontrado));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
  };

  const registrar = (datosUsuario) => {
    const existe = usuarios.some((u) => u.email === datosUsuario.email);
    if (existe) {
      return { success: false, message: "El email ya está registrado." };
    }
    const nuevoUsuario = {
      ...datosUsuario,
      id: Date.now(),
      rol: "usuario",
    };
    const nuevosUsuarios = [...usuarios, nuevoUsuario];
    setUsuarios(nuevosUsuarios);
    localStorage.setItem("usuarios", JSON.stringify(nuevosUsuarios));
    setUsuario(nuevoUsuario);
    localStorage.setItem("usuario", JSON.stringify(nuevoUsuario));
    return { success: true };
  };

  const actualizarPerfil = (datos) => {
    setUsuario((prev) => ({ ...prev, ...datos }));
    const nuevosUsuarios = usuarios.map((u) =>
      u.id === usuario.id ? { ...u, ...datos } : u
    );
    setUsuarios(nuevosUsuarios);
    localStorage.setItem("usuarios", JSON.stringify(nuevosUsuarios));
    localStorage.setItem("usuario", JSON.stringify({ ...usuario, ...datos }));
  };

  const eliminarUsuario = (idUsuario) => {
    const nuevosUsuarios = usuarios.filter((u) => u.id !== idUsuario);
    setUsuarios(nuevosUsuarios);
    localStorage.setItem("usuarios", JSON.stringify(nuevosUsuarios));
  };

  return (
    <UserContext.Provider
      value={{
        usuario,
        usuarios,
        login,
        logout,
        registrar,
        actualizarPerfil,
        eliminarUsuario,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

const useUsuario = () => {
  const contexto = useContext(UserContext);
  if (!contexto) {
    throw new Error("useUsuario debe usarse dentro de un ProveedorUsuario");
  }
  return contexto;
};

export { ProveedorUsuario, useUsuario };