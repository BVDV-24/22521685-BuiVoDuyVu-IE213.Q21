import React, { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import MovieDataService from "../services/movies";

function AddReview({ user }) {
  const { id: movieId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentReview = location.state?.currentReview;
  const editing = Boolean(currentReview);

  const [review, setReview] = useState(currentReview?.review || "");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChangeReview = (event) => {
    setReview(event.target.value);
  };

  const saveReview = () => {
    if (!user) {
      setError("Please login before submitting a review.");
      return;
    }

    if (!review.trim()) {
      setError("Review content cannot be empty.");
      return;
    }

    const data = editing
      ? {
          review_id: currentReview._id,
          review: review.trim(),
          user_id: user.id,
          name: user.name,
        }
      : {
          movie_id: movieId,
          review: review.trim(),
          user_id: user.id,
          name: user.name,
        };

    const request = editing
      ? MovieDataService.updateReview(data)
      : MovieDataService.createReview(data);

    request
      .then(() => {
        setSubmitted(true);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Cannot save review. Please verify backend endpoint and user id.");
      });
  };

  const deleteReview = () => {
    if (!editing || !user) return;

    MovieDataService.deleteReview({
      review_id: currentReview._id,
      user_id: user.id,
    })
      .then(() => navigate(`/movies/${movieId}`))
      .catch((err) => {
        console.error(err);
        setError("Cannot delete review.");
      });
  };

  if (!user) {
    return (
      <Alert variant="info">
        Please <Link to="/login">login</Link> before writing a review.
      </Alert>
    );
  }

  if (submitted) {
    return (
      <div>
        <Alert variant="success">Review submitted successfully.</Alert>
        <Button as={Link} to={`/movies/${movieId}`} variant="primary">
          Back to Movie
        </Button>
      </div>
    );
  }

  return (
    <div className="col-lg-7">
      <h2>{editing ? "Edit Review" : "Add Review"}</h2>
      {error && <Alert variant="warning">{error}</Alert>}
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Review</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            value={review}
            onChange={onChangeReview}
            aria-label="Review content"
          />
        </Form.Group>
        <Button variant="primary" onClick={saveReview} className="me-2">
          Submit
        </Button>
        {editing && (
          <Button variant="danger" onClick={deleteReview} className="me-2">
            Delete
          </Button>
        )}
        <Button as={Link} to={`/movies/${movieId}`} variant="secondary">
          Cancel
        </Button>
      </Form>
    </div>
  );
}

export default AddReview;
