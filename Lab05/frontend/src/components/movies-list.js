import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Row from "react-bootstrap/Row";
import Alert from "react-bootstrap/Alert";
import MovieDataService from "../services/movies";

const DEFAULT_POSTER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450'><rect width='100%' height='100%' fill='%23f2f2f2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%23666'>No Poster</text></svg>";

function MoviesList() {
  const [movies, setMovies] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState("All Ratings");
  const [ratings, setRatings] = useState(["All Ratings"]);
  const [error, setError] = useState("");

  useEffect(() => {
    retrieveMovies();
    retrieveRatings();
  }, []);

  const normalizeMovies = (responseData) => {
    if (Array.isArray(responseData)) return responseData;
    return responseData.movies || [];
  };

  const retrieveMovies = () => {
    MovieDataService.getAll()
      .then((response) => {
        setMovies(normalizeMovies(response.data));
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot retrieve movies. Please make sure the backend server is running.");
      });
  };

  const retrieveRatings = () => {
    MovieDataService.getRatings()
      .then((response) => {
        const backendRatings = response.data.ratings || response.data || [];
        setRatings(["All Ratings", ...backendRatings.filter(Boolean)]);
      })
      .catch((err) => {
        console.error(err);
        setRatings(["All Ratings"]);
      });
  };

  const onChangeSearchTitle = (event) => {
    setSearchTitle(event.target.value);
  };

  const onChangeSearchRating = (event) => {
    setSearchRating(event.target.value);
  };

  const findByTitle = () => {
    if (!searchTitle.trim()) {
      retrieveMovies();
      return;
    }

    MovieDataService.find(searchTitle.trim(), "title")
      .then((response) => {
        setMovies(normalizeMovies(response.data));
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot search movies by title.");
      });
  };

  const findByRating = () => {
    if (searchRating === "All Ratings") {
      retrieveMovies();
      return;
    }

    MovieDataService.find(searchRating, "rated")
      .then((response) => {
        setMovies(normalizeMovies(response.data));
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot search movies by rating.");
      });
  };

  return (
    <div>
      <Row className="mb-4 g-3">
        <Col md={7}>
          <InputGroup>
            <Form.Control
              aria-label="Search by title"
              value={searchTitle}
              onChange={onChangeSearchTitle}
            />
            <Button variant="primary" onClick={findByTitle}>Search</Button>
          </InputGroup>
        </Col>
        <Col md={5}>
          <InputGroup>
            <Form.Select value={searchRating} onChange={onChangeSearchRating}>
              {ratings.map((rating) => (
                <option value={rating} key={rating}>{rating}</option>
              ))}
            </Form.Select>
            <Button variant="primary" onClick={findByRating}>Search</Button>
          </InputGroup>
        </Col>
      </Row>

      {error && <Alert variant="warning">{error}</Alert>}

      <Row className="g-4">
        {movies.map((movie) => (
          <Col key={movie._id} sm={12} md={6} lg={4} xl={3}>
            <Card className="movie-card shadow-sm">
              <Card.Img
                className="movie-poster"
                variant="top"
                src={movie.poster || DEFAULT_POSTER}
                alt={movie.title || "Movie poster"}
              />
              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  Rating: {movie.rated || "N/A"}
                </Card.Subtitle>
                <Card.Text>{movie.plot || "No plot available."}</Card.Text>
                <Link to={`/movies/${movie._id}`}>View Reviews</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default MoviesList;
