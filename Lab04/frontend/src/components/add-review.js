import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function AddReview({ user }) {
  const { id } = useParams();
  const [review, setReview] = useState("");
  const [submittedReview, setSubmittedReview] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedReview({
      movie_id: id,
      review,
      user_id: user.id,
      name: user.name
    });
    setReview("");
  };

  if (!user) {
    return (
      <div className="page-card">
        <Alert variant="warning">
          You need to login before adding a review.
        </Alert>
        <Button as={Link} to="/login" variant="primary">
          Go to Login
        </Button>
      </div>
    );
  }

  return (
    <div className="page-card">
      <p className="muted-small mb-2">Movie ID: {id}</p>
      <h1 className="h3 mb-3">Add Review</h1>
      <p className="muted-small">
        Logged in as <strong>{user.name}</strong> with user ID <strong>{user.id}</strong>.
      </p>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="reviewText">
          <Form.Label>Review content</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            value={review}
            onChange={(event) => setReview(event.target.value)}
            aria-label="Review content"
            required
          />
        </Form.Group>
        <Button type="submit" variant="primary">
          Submit Review
        </Button>
      </Form>

      {submittedReview && (
        <Alert className="mt-4" variant="success">
          <strong>Review captured in frontend demo.</strong>
          <pre className="mb-0 mt-2">{JSON.stringify(submittedReview, null, 2)}</pre>
        </Alert>
      )}
    </div>
  );
}

export default AddReview;
