import { useParams } from "react-router-dom";
import gamesDataPC from "../data/gamesDataPC.js";
import gamesDataPlaystation from "../data/gamesDataPlaystation.js";
import gamesDataNuevosJuegos from "../data/gamesDataNuevosJuegos.js";
import gamesDataIndies from "../data/gamesDataIndies.js";
import "../styles/DetalleJuego.css";
import { useCarrito } from "../contexts/ContextoCarrito.jsx";

const DetalleJuego = () => {
  const { slug } = useParams();
  const { agregarAlCarrito } = useCarrito();

  const allGames = [
    ...(Array.isArray(gamesDataPC) ? gamesDataPC : []),
    ...(Array.isArray(gamesDataPlaystation) ? gamesDataPlaystation : []),
    ...(Array.isArray(gamesDataNuevosJuegos) ? gamesDataNuevosJuegos : []),
    ...(Array.isArray(gamesDataIndies) ? gamesDataIndies : []),
  ];

  const game = allGames.find((g) => {
    const gameSlug = (g.nombre || g.name || "").toLowerCase().replace(/\s+/g, "-");
    return gameSlug === slug;
  });

  const handleAddToCart = () => {
    if (game && agregarAlCarrito) {
      agregarAlCarrito(game);
      alert(`${game.nombre} ha sido añadido al carrito.`);
    } else if (!agregarAlCarrito) {
      alert("Error: No se pudo añadir al carrito.");
    }
  };

  if (!game) {
    return <div className="detalle-juego-not-found">Juego no encontrado.</div>;
  }

  const renderPrice = (price) => {
    if (typeof price === 'number') {
      return `$${price.toLocaleString('es-CL')}`;
    }
    return price;
  };

  return (
    <div className="detalle-juego">
      <header className="detalle-header">
        <img src={game.imagenUrl} alt={game.nombre} className="detalle-imagen" />
        <div className="detalle-info">
          <h1>{game.nombre}</h1>
          <p className="detalle-descripcion">{game.descripcion}</p>
          <div className="detalle-precio">{renderPrice(game.precio)}</div>
          {agregarAlCarrito && (
            <button onClick={handleAddToCart} className="btn-agregar-carrito">
              Añadir al Carrito
            </button>
          )}
        </div>
      </header>

      <main className="detalle-main">
        <section className="detalle-specs">
          <h2>Especificaciones</h2>
          <div className="specs-grid">
            {game.consola && <div className="spec-item"><strong>Consola:</strong> <p>{game.consola}</p></div>}
            {game.desarrollador && <div className="spec-item"><strong>Desarrollador:</strong> <p>{game.desarrollador}</p></div>}
            {game.fechaLanzamiento && <div className="spec-item"><strong>Lanzamiento:</strong> <p>{game.fechaLanzamiento}</p></div>}
            {game.calificacion && <div className="spec-item"><strong>Calificación:</strong> <p>{game.calificacion}</p></div>}
            {game.edadRecomendada && <div className="spec-item"><strong>Edad Recomendada:</strong> <p>{game.edadRecomendada}</p></div>}
            
            {game.requisitos && (
              <div className="spec-item">
                <strong>Requisitos:</strong>
                <p>{game.requisitos}</p>
              </div>
            )}
            
            {game.detalles && (
              <div className="spec-item">
                <strong>Detalles Adicionales:</strong>
                <p>{game.detalles}</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DetalleJuego;