import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Row from "react-bootstrap/Row";
import MovieDataService from "../services/movies";

const DEFAULT_POSTER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450'><rect width='100%' height='100%' fill='%23f2f2f2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%23666'>No Poster</text></svg>";

function MoviesList() {
  const [movies, setMovies] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState("All Ratings");
  const [ratings, setRatings] = useState(["All Ratings"]);
  const [currentPage, setCurrentPage] = useState(0);
  const [entriesPerPage, setEntriesPerPage] = useState(20);
  const [currentSearchMode, setCurrentSearchMode] = useState("all");
  const [error, setError] = useState("");

  const normalizeMovies = (responseData) => {
    if (Array.isArray(responseData)) return responseData;
    return responseData.movies || [];
  };

  const handleResponse = (response) => {
    setMovies(normalizeMovies(response.data));
    setError("");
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

  const fetchMoviesByCurrentMode = useCallback(() => {
    let request;

    if (currentSearchMode === "findByTitle" && searchTitle.trim()) {
      request = MovieDataService.find(
        searchTitle.trim(),
        "title",
        currentPage,
        entriesPerPage
      );
    } else if (currentSearchMode === "findByRating" && searchRating !== "All Ratings") {
      request = MovieDataService.find(
        searchRating,
        "rated",
        currentPage,
        entriesPerPage
      );
    } else {
      request = MovieDataService.getAll(currentPage, entriesPerPage);
    }

    request
      .then(handleResponse)
      .catch((err) => {
        console.error(err);
        setError("Cannot retrieve movies. Please make sure the backend server is running.");
      });
  }, [currentPage, entriesPerPage, currentSearchMode, searchTitle, searchRating]);

  useEffect(() => {
    retrieveRatings();
  }, []);

  useEffect(() => {
    fetchMoviesByCurrentMode();
  }, [fetchMoviesByCurrentMode]);

  const retrieveMovies = () => {
    setCurrentSearchMode("all");
    setSearchTitle("");
    setSearchRating("All Ratings");
    setCurrentPage(0);
  };

  const findByTitle = () => {
    setCurrentSearchMode("findByTitle");
    setSearchRating("All Ratings");
    setCurrentPage(0);
  };

  const findByRating = () => {
    setCurrentSearchMode("findByRating");
    setSearchTitle("");
    setCurrentPage(0);
  };

  const retrieveNextPage = () => {
    setCurrentPage((previousPage) => previousPage + 1);
  };

  const retrievePreviousPage = () => {
    setCurrentPage((previousPage) => Math.max(previousPage - 1, 0));
  };

  const onChangeSearchTitle = (event) => {
    setSearchTitle(event.target.value);
  };

  const onChangeSearchRating = (event) => {
    setSearchRating(event.target.value);
  };

  const onChangeEntriesPerPage = (event) => {
    setEntriesPerPage(Number(event.target.value));
    setCurrentPage(0);
  };

  return (
    <div>
      <Row className="mb-4 g-3">
        <Col md={6} lg={5}>
          <InputGroup>
            <Form.Control
              aria-label="Search by title"
              value={searchTitle}
              onChange={onChangeSearchTitle}
            />
            <Button variant="primary" onClick={findByTitle}>Search</Button>
          </InputGroup>
        </Col>
        <Col md={4} lg={4}>
          <InputGroup>
            <Form.Select value={searchRating} onChange={onChangeSearchRating}>
              {ratings.map((rating) => (
                <option value={rating} key={rating}>{rating}</option>
              ))}
            </Form.Select>
            <Button variant="primary" onClick={findByRating}>Search</Button>
          </InputGroup>
        </Col>
        <Col md={2} lg={3}>
          <Button variant="secondary" onClick={retrieveMovies} className="w-100">
            Reset
          </Button>
        </Col>
      </Row>

      <div className="pagination-panel mb-4">
        <Button variant="outline-secondary" onClick={retrievePreviousPage} disabled={currentPage === 0}>
          Previous
        </Button>
        <span>Page: <strong>{currentPage + 1}</strong></span>
        <Button variant="outline-primary" onClick={retrieveNextPage}>
          Next
        </Button>
        <Form.Select
          value={entriesPerPage}
          onChange={onChangeEntriesPerPage}
          style={{ width: "160px" }}
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
        </Form.Select>
        <span className="text-muted">Mode: {currentSearchMode}</span>
      </div>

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
