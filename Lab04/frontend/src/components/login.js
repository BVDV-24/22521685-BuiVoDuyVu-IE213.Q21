import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function Login({ setUser }) {
  const navigate = useNavigate();
  const [name, setName] = useState("BuiVoDuyVu");
  const [id, setId] = useState("22521685");

  const handleSubmit = (event) => {
    event.preventDefault();
    setUser({ name, id });
    navigate("/");
  };

  return (
    <div className="page-card">
      <h1 className="h3 mb-3">Login</h1>
      <p className="muted-small">
        This login page stores user information in React state for Lab 04 navigation and review testing.
      </p>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="loginName">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="loginUserId">
          <Form.Label>User ID</Form.Label>
          <Form.Control
            type="text"
            value={id}
            onChange={(event) => setId(event.target.value)}
            required
          />
        </Form.Group>
        <Button type="submit" variant="primary">
          Login
        </Button>
      </Form>
    </div>
  );
}

export default Login;
