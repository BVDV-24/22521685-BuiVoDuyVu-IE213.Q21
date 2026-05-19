import express from "express";
import cors from "cors";
import movies from "./api/movies.route.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "IE213.Q21 Lab03 backend is running",
    movies_endpoint: "/api/v1/movies",
    review_endpoint: "/api/v1/movies/review"
  });
});

app.use("/api/v1/movies", movies);

app.use("*", (req, res) => {
  res.status(404).json({ error: "not found" });
});

export default app;
