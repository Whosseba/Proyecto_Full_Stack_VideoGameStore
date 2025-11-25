import { createContext, useState, useContext, useEffect } from "react";
import gamesDataPlaystation from "../data/gamesDataPlaystation";
import gamesDataPC from "../data/gamesDataPC";
import gamesDataIndies from "../data/gamesDataIndies";
import gamesDataNuevosJuegos from "../data/gamesDataNuevosJuegos";

const ContextoJuego = createContext();

export const ProveedorJuego = ({ children }) => {
  const [juegos, setJuegos] = useState([]);

  useEffect(() => {
    try {
      const juegosGuardados = localStorage.getItem("juegos");
      if (juegosGuardados) {
        setJuegos(JSON.parse(juegosGuardados));
      } else {
        throw new Error("No hay juegos guardados, cargando desde data.");
      }
    } catch (error) {
      console.warn("Error al leer juegos de localStorage, reiniciando:", error);
      const todosLosJuegos = [
        ...gamesDataPlaystation,
        ...gamesDataPC,
        ...gamesDataIndies,
        ...gamesDataNuevosJuegos,
      ].map((juego, index) => ({ ...juego, id: juego.id || `juego-${index}` }));
      setJuegos(todosLosJuegos);
      localStorage.setItem("juegos", JSON.stringify(todosLosJuegos));
    }
  }, []);

  const agregarJuego = (juego) => {
    const nuevoJuego = { ...juego, id: `juego-${Date.now()}` };
    const nuevosJuegos = [...juegos, nuevoJuego];
    setJuegos(nuevosJuegos);
    localStorage.setItem("juegos", JSON.stringify(nuevosJuegos));
  };

  const actualizarJuego = (juegoActualizado) => {
    const nuevosJuegos = juegos.map((juego) =>
      juego.id === juegoActualizado.id ? juegoActualizado : juego
    );
    setJuegos(nuevosJuegos);
    localStorage.setItem("juegos", JSON.stringify(nuevosJuegos));
  };

  const eliminarJuego = (idJuego) => {
    const nuevosJuegos = juegos.filter((juego) => juego.id !== idJuego);
    setJuegos(nuevosJuegos);
    localStorage.setItem("juegos", JSON.stringify(nuevosJuegos));
  };

  return (
    <ContextoJuego.Provider
      value={{ juegos, agregarJuego, actualizarJuego, eliminarJuego }}
    >
      {children}
    </ContextoJuego.Provider>
  );
};

export const useJuego = () => {
  const contexto = useContext(ContextoJuego);
  if (!contexto) {
    throw new Error("useJuego debe usarse dentro de un ProveedorJuego");
  }
  return contexto;
};