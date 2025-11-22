import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { API } from "../services/api"
import "../styles/Home.css"

export default function Home() {
  const [featuredGames, setFeaturedGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get("/videojuegos/")
      .then((res) => {
        setFeaturedGames(res.data.slice(0, 6))
        setLoading(false)
      })
      .catch(() => {
        console.log("Error al cargar videojuegos")
        setLoading(false)
      })
  }, [])

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">GAME STORE</h1>
          <p className="hero-subtitle">Descubre los mejores videojuegos del momento</p>

          <Link to="/juegos" className="cta-button">
            Explorar Tienda
            <span className="arrow">→</span>
          </Link>

        </div>
        <div className="hero-glow"></div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2>Juegos Destacados</h2>
          <div className="header-line"></div>
        </div>

        {loading ? (
          <div className="loading">Cargando juegos...</div>
        ) : (
          <div className="games-grid">
            {featuredGames.map((game) => (
              <Link to={`/juego/${game.id}`} key={game.id} className="game-featured-card">
                <div className="card-image-wrapper">
                  <img src={game.imagenUrl || "/placeholder.svg?height=200&width=300"} alt={game.nombre} />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-content">
                  <h3>{game.nombre}</h3>
                  <p className="card-desc">{game.descripcion?.substring(0, 50)}...</p>
                  <div className="card-footer">
                    <span className="price">${game.precio || "19.99"}</span>
                    <button className="add-cart">Comprar</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="features-section">
        <div className="section-header">
          <h2>Por Qué Elegirnos</h2>
          <div className="header-line"></div>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Entregas Rápidas</h3>
            <p>Acceso inmediato a tus juegos favoritos</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>100% Seguro</h3>
            <p>Transacciones seguras y protegidas</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💎</div>
            <h3>Precios Competitivos</h3>
            <p>Las mejores ofertas del mercado</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Gran Catalogo</h3>
            <p>Miles de juegos para todas las plataformas</p>
          </div>
        </div>
      </section>
    </div>
  )
}
