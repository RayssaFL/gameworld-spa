import Button from 'react-bootstrap/Button';
import FavoriteButton from './FavoriteButton';
import Card from 'react-bootstrap/Card';
import { Link } from "react-router-dom";

function GameCard({ game, favoritos, setFavoritos }) {
  return (
    <Card className="shadow h-100">
      <Card.Img variant="top" src={game.imagem} style={{ height: "200px", objectFit: "cover" }}/>
      <Card.Body className="d-flex flex-column">
        <Card.Title>{game.nome}</Card.Title>
        <Card.Text>{game.descricao}</Card.Text>
        <Button as={Link} to={`/detalhe/${game.id}`} className="mt-auto mb-2">Ver detalhes</Button>
        <FavoriteButton  game={game} favoritos={favoritos} setFavoritos={setFavoritos}> Favoritar</FavoriteButton>
      </Card.Body>
    </Card>
  );
}

export default GameCard;