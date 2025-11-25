import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";
import "../styles/Ofertas.css";
import gamesDataPlaystation from "../data/gamesDataPlaystation.js";
import gamesDataNuevosJuegos from "../data/gamesDataNuevosJuegos.js";
import GameCard from "../components/GameCard.jsx";

function Home() {
  const [upcomingGames, setUpcomingGames] = useState([]);
  const [offerGames, setOfferGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUpcomingGames(gamesDataNuevosJuegos || []);
    
    const offers = (gamesDataPlaystation || []).filter(
      (game) => game.id === 1 || game.id === 2
    );
    setOfferGames(offers);
    setLoading(false);
  }, []);

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">GAME STORE</h1>
          <p className="hero-subtitle">
            Descubre los mejores videojuegos del momento
          </p>
          <Link to="/juegos" className="cta-button">
            Explorar Tienda
            <span className="arrow">→</span>
          </Link>
        </div>
        <div className="hero-glow"></div>
      </section>

      <section className="offers-section">
        <div className="section-header">
          <h2>Ofertas Especiales</h2>
          <div className="header-line"></div>
        </div>
        <div className="offers-grid">
          {loading ? (
            <div>Cargando...</div>
          ) : (
            offerGames.map((game) => (
              <GameCard game={game} key={game.id} />
            ))
          )}
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2>Próximas Incorporaciones</h2>
          <div className="header-line"></div>
        </div>

        {loading ? (
          <div className="loading">Cargando juegos...</div>
        ) : (
          <div className="games-grid">
            {upcomingGames.map((game) => (
              <GameCard game={game} key={game.id} />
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
  );
}

export default Home;