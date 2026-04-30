import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import GameCard from "./GameCard";

function GameList({ games, favoritos, setFavoritos }) {
  return (
    <Container>
      <Row>
        {games.map((game) => (
          <Col key={game.id} xs={12} md={6} lg={4} className="mb-4">
            <GameCard game={game} favoritos={favoritos} setFavoritos={setFavoritos}/>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default GameList;