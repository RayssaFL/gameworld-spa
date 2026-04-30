import { useParams } from "react-router-dom";
import { games } from "../data/games";
import { Container, Row, Col, Card } from "react-bootstrap";

function Detail() {
  const { id } = useParams();
  const game = games.find(g => g.id === Number(id));
  if (!game) {
    return <p>Jogo não encontrado</p>;
  }
  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow">
            <Card.Img
              variant="top"
              src={game.imagem}
              style={{ height: "300px", objectFit: "cover" }}/>
            <Card.Body>
              <Card.Title>{game.nome}</Card.Title>
              <Card.Text>{game.descricao}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Detail;