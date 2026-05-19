import { Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

const sampleMovies = [
  {
    _id: "573a1390f29313caabcd446f",
    title: "Blacksmith Scene",
    year: 1893,
    rated: "UNRATED",
    plot: "A short sample movie used to verify movie listing, detail route, and review route."
  },
  {
    _id: "573a1390f29313caabcd4803",
    title: "The Great Train Robbery",
    year: 1903,
    rated: "TV-G",
    plot: "A demonstration item for the Movie Reviews frontend created in Lab 04."
  },
  {
    _id: "573a1391f29313caabcd681d",
    title: "The Blue Bird",
    year: 1918,
    rated: "PASSED",
    plot: "Sample movie record for the frontend navigation demonstration."
  }
];

function MoviesList() {
  return (
    <div className="page-card">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h1 className="h3 mb-2">Movies</h1>
          <p className="muted-small mb-0">
            This page represents the movie list component required in Lab 04.
          </p>
        </div>
      </div>

      <Row className="g-4">
        {sampleMovies.map((movie) => (
          <Col md={6} lg={4} key={movie._id}>
            <Card className="movie-card">
              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {movie.year} - {movie.rated}
                </Card.Subtitle>
                <Card.Text>{movie.plot}</Card.Text>
                <div className="d-flex gap-2">
                  <Button as={Link} to={`/movies/${movie._id}`} variant="primary" size="sm">
                    View details
                  </Button>
                  <Button as={Link} to={`/movies/${movie._id}/review`} variant="outline-primary" size="sm">
                    Add review
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default MoviesList;
