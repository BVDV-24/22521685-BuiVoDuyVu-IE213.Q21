import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function Login({ setUser }) {
  const navigate = useNavigate();
  const [name, setName] = useState("Bui Vo Duy Vu");
  const [id, setId] = useState("22521685");

  const login = (event) => {
    event.preventDefault();
    setUser({
      name: name.trim() || "Guest",
      id: id.trim() || "22521685",
    });
    navigate("/");
  };

  return (
    <div className="col-md-6 col-lg-4">
      <h2>Login</h2>
      <p className="text-muted">
        Use MSSV as user_id so Edit/Delete only appears for your own reviews.
      </p>
      <Form onSubmit={login}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label="Name"
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>User ID / MSSV</Form.Label>
          <Form.Control
            value={id}
            onChange={(event) => setId(event.target.value)}
            aria-label="User ID"
          />
        </Form.Group>
        <Button type="submit" variant="primary">Login</Button>
      </Form>
    </div>
  );
}

export default Login;
