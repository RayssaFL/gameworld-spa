import Button from "react-bootstrap/Button";

function FavoriteButton({ game, favoritos, setFavoritos }) {

  const jaExiste = favoritos.some(f => f.id === game.id);

  function favoritar() {
    if (jaExiste) {
      const novos = favoritos.filter(f => f.id !== game.id);
      setFavoritos(novos);
    } else {
      setFavoritos([...favoritos, game]);
    }
  }
  return (
    <Button variant={jaExiste ? "secondary" : "warning"} onClick={favoritar}>{jaExiste ? "Favoritado" : "Favoritar"}</Button>
  );
}

export default FavoriteButton;