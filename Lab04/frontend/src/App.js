import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import MoviesList from "./components/movies-list";
import Movie from "./components/movie";
import AddReview from "./components/add-review";
import Login from "./components/login";

function App() {
  const [user, setUser] = useState(null);

  const logout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Movie Reviews
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="movie-review-navbar" />
          <Navbar.Collapse id="movie-review-navbar">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                Movies
              </Nav.Link>
            </Nav>
            <Nav>
              {user ? (
                <>
                  <Navbar.Text className="me-3">
                    Signed in as: <strong>{user.name}</strong>
                  </Navbar.Text>
                  <Nav.Link as="button" className="btn btn-link nav-link" onClick={logout}>
                    Logout
                  </Nav.Link>
                </>
              ) : (
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="app-page">
        <Routes>
          <Route path="/" element={<MoviesList />} />
          <Route path="/movies/:id" element={<Movie />} />
          <Route path="/movies/:id/review" element={<AddReview user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
