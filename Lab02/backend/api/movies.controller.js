import MoviesDAO from "../dao/moviesDAO.js";

export default class MoviesController {
  static async apiGetMovies(req, res) {
    const moviesPerPage = req.query.moviesPerPage
      ? parseInt(req.query.moviesPerPage, 10)
      : 20;

    const page = req.query.page ? parseInt(req.query.page, 10) : 0;

    const filters = {};
    if (req.query.rated) {
      filters.rated = req.query.rated;
    } else if (req.query.title) {
      filters.title = req.query.title;
    }

    try {
      const { moviesList, totalNumMovies } = await MoviesDAO.getMovies({
        filters,
        page,
        moviesPerPage
      });

      const response = {
        movies: moviesList,
        page,
        filters,
        entries_per_page: moviesPerPage,
        total_results: totalNumMovies
      };

      res.json(response);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
