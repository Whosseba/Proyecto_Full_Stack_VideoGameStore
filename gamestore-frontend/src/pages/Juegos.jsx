import { useState, useEffect } from "react";
import GameCard from "../components/GameCard";
import gamesDataPlaystation from "../data/gamesDataPlaystation.js";
import gamesDataPC from "../data/gamesDataPC.js";
import gamesDataIndies from "../data/gamesDataIndies.js";
import gamesDataNuevosJuegos from "../data/gamesDataNuevosJuegos.js";
import "../styles/Juegos.css"; // Importamos el nuevo archivo de estilos

const shuffleArray = (array) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

function Juegos() {
  const [shuffledGames, setShuffledGames] = useState([]);

  useEffect(() => {
    const allGames = [
      ...(gamesDataPlaystation || []),
      ...(gamesDataPC || []),
      ...(gamesDataIndies || []),
      ...(gamesDataNuevosJuegos || []),
    ];
    setShuffledGames(shuffleArray(allGames));
  }, []);

  return (
    <div className="juegos-container">
      <h1 className="juegos-title">Todos los Juegos</h1>
      <div className="juegos-grid">
        {shuffledGames.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </div>
    </div>
  );
}

export default Juegos;