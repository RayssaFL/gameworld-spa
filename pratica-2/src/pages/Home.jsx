import { useState, useEffect } from "react";
import { games as data } from "../data/games";
import GameList from "../components/GameList";

function Home({favoritos, setFavoritos}) {
  const [games, setGames] = useState([]);
  useEffect(() => {setGames(data);}, []);
  return (
    <>
      <h1>Lista de Jogos</h1>
      <GameList games={games} favoritos={favoritos} setFavoritos={setFavoritos} />
    </>
  );
}
export default Home;