import { useState } from "react";
import GameCard from "../components/GameCard";
import { gamesData } from "../data/gamesData";

export default function Juegos() {
  const [games] = useState(gamesData);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
      {games.map((g) => (
        <GameCard key={g.id} game={g} />
      ))}
    </div>
  );
}
