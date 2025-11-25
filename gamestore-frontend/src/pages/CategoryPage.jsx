import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import gamesDataPlaystation from "../data/gamesDataPlaystation.js";
import gamesDataPC from "../data/gamesDataPC.js";
import gamesDataIndies from "../data/gamesDataIndies.js";
import gamesDataNuevosJuegos from "../data/gamesDataNuevosJuegos.js";
import "../styles/Home.css";
import GameCard from "../components/GameCard.jsx";

export default function CategoryPage() {
  const { category } = useParams(); // Corregido: de 'slug' a 'category'
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryNameMap = {
    "exclusivos-de-playstation": "Exclusivos de Playstation",
    "exclusivos-de-pc": "Exclusivos de PC",
    "juegos-indies": "Juegos Indies",
    "proximas-incorporaciones": "Proximas Incorporaciones",
  };

  const categoryTitle = categoryNameMap[category] || "Categoría";

  useEffect(() => {
    const getCategorySlug = (catNombre) => {
      return catNombre.toLowerCase().replace(/\s+/g, "-");
    }

    const allGames = [
      ...(gamesDataPlaystation || []),
      ...(gamesDataPC || []),
      ...(gamesDataIndies || []),
      ...(gamesDataNuevosJuegos || []),
    ];
    
    const filteredGames = allGames.filter(game => game.categoria && getCategorySlug(game.categoria) === category);
    setGames(filteredGames);
    setLoading(false);
  }, [category]);

  return (
    <div className="home-container" style={{ paddingTop: 100 }}>
      <section className="featured-section">
        <div className="section-header">
          <h2>{categoryTitle}</h2>
          <div className="header-line"></div>
        </div>

        {loading ? (
          <div className="loading">Cargando juegos...</div>
        ) : games.length === 0 ? (
          <div className="loading">No hay juegos en esta categoría.</div>
        ) : (
          <div className="games-grid">
            {games.map((game) => (
              <GameCard game={game} key={game.id} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}