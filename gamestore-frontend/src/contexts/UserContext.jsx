import { createContext, useState, useContext, useEffect } from "react";
import { usuarios as usuariosData } from "../data/users.js";

// 1. Crear el Contexto
export const UserContext = createContext();

// 2. Crear un Hook personalizado para usar el contexto más fácilmente
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser debe usarse dentro de un UserProvider");
  }
  return context;
};

// 3. Crear el Proveedor del Contexto
export const UserProvider = ({ children }) => {
  // Estado para la lista completa de usuarios
  const [usuarios, setUsuarios] = useState(() => {
    try {
      const usuariosGuardados = localStorage.getItem("usuarios");
      return usuariosGuardados ? JSON.parse(usuariosGuardados) : usuariosData;
    } catch (error) {
      console.error("Error al leer usuarios del localStorage:", error);
      return usuariosData;
    }
  });

  // Estado para el usuario que ha iniciado sesión
  const [usuario, setUsuario] = useState(() => {
    try {
      const usuarioGuardado = localStorage.getItem("usuario");
      return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
    } catch (error) {
      console.error("Error al leer usuario del localStorage:", error);
      return null;
    }
  });

  // Efecto para persistir la lista de usuarios en localStorage
  useEffect(() => {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }, [usuarios]);

  // Efecto para persistir el usuario logueado en localStorage
  useEffect(() => {
    if (usuario) {
      localStorage.setItem("usuario", JSON.stringify(usuario));
    } else {
      localStorage.removeItem("usuario");
    }
  }, [usuario]);

  // Función para iniciar sesión
  const login = (email, password) => {
    const usuarioEncontrado = usuarios.find(
      (u) => u.email === email && u.password === password
    );
    if (usuarioEncontrado) {
      setUsuario(usuarioEncontrado);
      return { success: true };
    }
    return { success: false, message: "Credenciales incorrectas." };
  };

  // Función para cerrar sesión
  const logout = () => {
    setUsuario(null);
  };

  // Función para registrar un nuevo usuario
  const registrar = (datosUsuario) => {
    const existe = usuarios.some((u) => u.email === datosUsuario.email);
    if (existe) {
      return { success: false, message: "El email ya está registrado." };
    }

    const nuevoUsuario = {
      id: Date.now(),
      nombre: datosUsuario.nombre,
      email: datosUsuario.email,
      password: datosUsuario.password,
      rut: datosUsuario.rut,
      telefono: datosUsuario.telefono,
      rol: "usuario",
    };

    const nuevosUsuarios = [...usuarios, nuevoUsuario];
    setUsuarios(nuevosUsuarios);
    
    setUsuario(nuevoUsuario);
    
    return { success: true };
  };

  // Función para actualizar los datos de un usuario
  const actualizarUsuario = (datosActualizados) => {
    const usuariosActualizados = usuarios.map((u) =>
      u.id === usuario.id ? { ...u, ...datosActualizados } : u
    );
    setUsuarios(usuariosActualizados);

    const usuarioActualizado = { ...usuario, ...datosActualizados };
    setUsuario(usuarioActualizado);

    return { success: true, message: "Perfil actualizado correctamente." };
  };

  // Función para eliminar un usuario (nueva)
  const eliminarUsuario = (idUsuario) => {
    // Evitar que el admin se elimine a sí mismo
    if (usuario && usuario.id === idUsuario) {
      alert("No puedes eliminar tu propia cuenta de administrador.");
      return;
    }

    const usuariosActualizados = usuarios.filter((u) => u.id !== idUsuario);
    setUsuarios(usuariosActualizados);
  };

  // --- Valores Derivados para el Contexto ---
  const isAuthenticated = !!usuario;
  const isAdmin = usuario?.rol === "admin";
  const loading = false; // La carga desde localStorage es síncrona

  // El valor que proveerá el contexto a sus hijos
  const value = {
    usuario,
    usuarios,
    login,
    logout,
    registrar,
    actualizarUsuario,
    eliminarUsuario, // Exportar la nueva función
    isAuthenticated,
    isAdmin,
    loading,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};