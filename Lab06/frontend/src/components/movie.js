import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import moment from "moment";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import MovieDataService from "../services/movies";

const DEFAULT_POSTER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450'><rect width='100%' height='100%' fill='%23f2f2f2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%23666'>No Poster</text></svg>";

function Movie({ user }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMovie(id);
  }, [id]);

  const getMovie = (movieId) => {
    MovieDataService.get(movieId)
      .then((response) => {
        setMovie(response.data);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot retrieve movie detail. Please check backend and movie id.");
      });
  };

  const deleteReview = (reviewId, index) => {
    if (!user) return;

    MovieDataService.deleteReview({
      review_id: reviewId,
      user_id: user.id,
    })
      .then(() => {
        const updatedReviews = [...(movie.reviews || [])];
        updatedReviews.splice(index, 1);
        setMovie({
          ...movie,
          reviews: updatedReviews,
        });
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot delete review. Please verify the review owner and backend endpoint.");
      });
  };

  if (error) {
    return <Alert variant="warning">{error}</Alert>;
  }

  if (!movie) {
    return <p>Loading movie...</p>;
  }

  const reviews = movie.reviews || [];

  return (
    <div>
      <Row className="g-4">
        <Col md={4} lg={3}>
          <img
            src={movie.poster || DEFAULT_POSTER}
            alt={movie.title || "Movie poster"}
            className="img-fluid rounded shadow-sm"
          />
        </Col>
        <Col md={8} lg={9}>
          <h2>{movie.title}</h2>
          <p className="text-muted">Rated: {movie.rated || "N/A"}</p>
          <p>{movie.plot || "No plot available."}</p>
          {user ? (
            <Button as={Link} to={`/movies/${id}/review`} variant="primary">
              Add Review
            </Button>
          ) : (
            <Alert variant="info" className="mt-3">
              Please login to add, edit, or delete your review.
            </Alert>
          )}
        </Col>
      </Row>

      <hr className="my-4" />
      <h3>Reviews</h3>
      {reviews.length === 0 && <p>No reviews for this movie yet.</p>}
      {reviews.map((review, index) => {
        const canModify = Boolean(user && user.id === review.user_id);
        return (
          <Card key={review._id} className="review-card">
            <Card.Body>
              <Card.Title>{review.name || "Anonymous"}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                reviewed on {review.date ? moment(review.date).format("Do MMMM YYYY, HH:mm") : "unknown date"}
              </Card.Subtitle>
              <Card.Text>{review.review}</Card.Text>
              {canModify && (
                <div className="d-flex gap-2">
                  <Button
                    as={Link}
                    to={`/movies/${id}/review`}
                    state={{ currentReview: review }}
                    variant="outline-primary"
                    size="sm"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteReview(review._id, index)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        );
      })}
    </div>
  );
}

export default Movie;
