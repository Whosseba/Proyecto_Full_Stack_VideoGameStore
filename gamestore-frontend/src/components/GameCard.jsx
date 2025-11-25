import { Link } from "react-router-dom";
import "../styles/GameCard.css";

function GameCard({ game }) {
  const gameSlug = (game.nombre || game.name)
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <Link to={`/juego/${gameSlug}`} className="game-card">
      <div className="game-card__image-container">
        <img
          src={game.imagenUrl || "/placeholder.svg"}
          alt={game.nombre}
          className="game-card__image"
        />
        <div className="game-card__overlay"></div>
      </div>
      <div className="game-card__content">
        <h3 className="game-card__title">{game.nombre}</h3>
        <p className="game-card__description">
          {game.descripcion?.substring(0, 80)}...
        </p>
        <div className="game-card__footer">
          <span className="game-card__price">${game.precio}</span>
          <div className="game-card__button">Ver más</div>
        </div>
      </div>
    </Link>
  );
}

export default GameCard;