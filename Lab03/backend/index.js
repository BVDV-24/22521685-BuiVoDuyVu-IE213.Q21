import app from "./server.js";
import mongodb from "mongodb";
import dotenv from "dotenv";
import MoviesDAO from "./dao/moviesDAO.js";
import ReviewsDAO from "./dao/reviewsDAO.js";

dotenv.config();

const MongoClient = mongodb.MongoClient;
const port = process.env.PORT || 3000;
const uri = process.env.MOVIEREVIEWS_DB_URI;

if (!uri) {
  console.error("Missing MOVIEREVIEWS_DB_URI. Please create backend/.env from .env.example.");
  process.exit(1);
}

MongoClient.connect(uri)
  .catch((err) => {
    console.error("Cannot connect to MongoDB Atlas");
    console.error(err.stack);
    process.exit(1);
  })
  .then(async (client) => {
    await MoviesDAO.injectDB(client);
    await ReviewsDAO.injectDB(client);

    app.listen(port, () => {
      console.log(`Lab03 server is running on http://localhost:${port}`);
    });
  });
