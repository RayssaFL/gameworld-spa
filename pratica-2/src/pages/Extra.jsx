function Extra({ favoritos }) {
  return (
    <div>
      <h1>Favoritos</h1>

      {favoritos.length === 0 ? (
        <p>Nenhum jogo favoritado</p>
      ) : (
        favoritos.map((game) => (
          <p key={game.id}>{game.nome}</p>
        ))
      )}
    </div>
  );
}

export default Extra;