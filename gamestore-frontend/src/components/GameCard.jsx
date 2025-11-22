import { Link } from "react-router-dom"
import "../styles/GameCard.css"

export default function GameCard({ game }) {
  return (
    <div className="game-card">
      <div className="game-card-image">
        <img src={game.imagenUrl || "/placeholder.svg"} alt={game.nombre} />
        <div className="game-card-badge">{game.edadRecomendada}</div>
      </div>
      <div className="game-card-content">
        <h3>{game.nombre}</h3>
        <p className="game-card-description">{game.descripcion}</p>
        <div className="game-card-info">
          <span className="game-consola">{game.consola}</span>
          <span className="game-categoria">{game.categoria}</span>
        </div>
        <div className="game-card-footer">
          <span className="game-precio">${game.precio}</span>
          <Link to={`/juego/${game.id}`} className="btn-ver-mas">
            Ver más
          </Link>
        </div>
      </div>
    </div>
  )
}
