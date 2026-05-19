let moviesCollection;

export default class MoviesDAO {
  static async injectDB(client) {
    if (moviesCollection) {
      return;
    }

    try {
      const namespace = process.env.MOVIEREVIEWS_NS || "sample_mflix";
      moviesCollection = client.db(namespace).collection("movies");
    } catch (error) {
      console.error(`Unable to establish a collection handle in MoviesDAO: ${error}`);
    }
  }

  static async getMovies({ filters = {}, page = 0, moviesPerPage = 20 } = {}) {
    if (!moviesCollection) {
      throw new Error("Movies collection has not been initialized. Call injectDB() first.");
    }

    let query = {};

    if (filters.title) {
      query = { $text: { $search: filters.title } };
    } else if (filters.rated) {
      query = { rated: { $eq: filters.rated } };
    }

    try {
      const cursor = moviesCollection
        .find(query)
        .limit(moviesPerPage)
        .skip(moviesPerPage * page);

      const moviesList = await cursor.toArray();
      const totalNumMovies = await moviesCollection.countDocuments(query);

      return { moviesList, totalNumMovies };
    } catch (error) {
      console.error(`Unable to issue find command: ${error}`);
      return { moviesList: [], totalNumMovies: 0 };
    }
  }
}
