import { Link, useParams } from "react-router-dom";
import Button from "react-bootstrap/Button";

const sampleMovie = {
  title: "Blacksmith Scene",
  year: 1893,
  rated: "UNRATED",
  plot: "Three men hammer on an anvil and pass a bottle of beer around. This local record is used to demonstrate the Movie component before connecting to the backend API.",
  reviews: [
    {
      name: "Student 22521685",
      review: "The detail page and review list render correctly."
    },
    {
      name: "Demo User",
      review: "This component is ready to receive movie data from the backend in later labs."
    }
  ]
};

function Movie() {
  const { id } = useParams();

  return (
    <div className="page-card">
      <p className="muted-small mb-2">Movie ID: {id}</p>
      <h1 className="h3">{sampleMovie.title}</h1>
      <p className="text-muted">
        {sampleMovie.year} - {sampleMovie.rated}
      </p>
      <p>{sampleMovie.plot}</p>

      <div className="mb-4">
        <Button as={Link} to={`/movies/${id}/review`} variant="primary">
          Add Review
        </Button>
      </div>

      <h2 className="h5 mb-3">Reviews</h2>
      {sampleMovie.reviews.map((item, index) => (
        <div className="review-box" key={`${item.name}-${index}`}>
          <strong>{item.name}</strong>
          <p className="mb-0">{item.review}</p>
        </div>
      ))}
    </div>
  );
}

export default Movie;
