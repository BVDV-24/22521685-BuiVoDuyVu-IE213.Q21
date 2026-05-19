import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import app from "./server.js";
import MoviesDAO from "./dao/moviesDAO.js";

dotenv.config();

const port = process.env.PORT || 3000;
const uri = process.env.MOVIEREVIEWS_DB_URI;

async function main() {
  if (!uri || uri.includes("<username>") || uri.includes("<password>") || uri.includes("<cluster-url>")) {
    console.error("Missing MongoDB Atlas URI. Please update MOVIEREVIEWS_DB_URI in the .env file.");
    process.exit(1);
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 50,
    serverSelectionTimeoutMS: 5000
  });

  try {
    await client.connect();
    await MoviesDAO.injectDB(client);

    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
      console.log(`Movies endpoint: http://localhost:${port}/api/v1/movies`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

main();
