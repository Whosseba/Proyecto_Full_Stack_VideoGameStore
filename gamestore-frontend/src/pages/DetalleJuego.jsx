import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext"; // ruta corregida
import { gamesData } from "../data/gamesData";

import "../styles/DetalleJuego.css";

const DetalleJuego = () => {
  const { id } = useParams(); // obtenemos el id desde la URL
  const navigate = useNavigate(); // para navegar a otra ruta
  const { addToCart } = useUser(); // usamos UserContext
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const gameId = parseInt(id);
      const foundGame = gamesData.find((g) => g.id === gameId);
      setGame(foundGame || null);
      setLoading(false);
    }
  }, [id]);

  const handleAddToCart = () => {
    if (game) {
      addToCart(game);
      navigate("/carrito"); // redirige al carrito
    }
  };

  if (loading) return <div className="loading">Cargando...</div>;
  if (!game) return <div className="error">No se encontró el juego</div>;

  return (
    <div className="detalle-juego">
      <div className="detalle-header">
        <img src={game.imagenUrl} alt={game.nombre} className="detalle-imagen" />
        <div className="detalle-info">
          <h1>{game.nombre}</h1>
          <p className="detalle-descripcion">{game.descripcion}</p>
          <p className="detalle-precio">Precio: ${game.precio}</p>
        </div>
      </div>
      <div className="detalle-specs">
        <h2>Especificaciones</h2>
        <div className="spec-item"><strong>Consola:</strong> {game.consola}</div>
        <div className="spec-item"><strong>Categoría:</strong> {game.categoria}</div>
        <div className="spec-item"><strong>Edad Recomendada:</strong> {game.edadRecomendada}</div>
        <div className="spec-item"><strong>Desarrollador:</strong> {game.desarrollador}</div>
        <div className="spec-item"><strong>Fecha de Lanzamiento:</strong> {game.fechaLanzamiento}</div>
        <div className="spec-item"><strong>Requisitos:</strong> {game.requisitos}</div>
        <button className="btn-agregar-carrito" onClick={handleAddToCart}>
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default DetalleJuego;
