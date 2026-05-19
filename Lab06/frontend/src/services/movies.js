import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:3000/api/v1/movies";

class MovieDataService {
  getAll(page = 0, moviesPerPage = 20) {
    return axios.get(API_BASE_URL, {
      params: {
        page,
        moviesPerPage,
      },
    });
  }

  get(id) {
    return axios.get(`${API_BASE_URL}/id/${id}`);
  }

  find(query, by = "title", page = 0, moviesPerPage = 20) {
    return axios.get(API_BASE_URL, {
      params: {
        [by]: query,
        page,
        moviesPerPage,
      },
    });
  }

  createReview(data) {
    return axios.post(`${API_BASE_URL}/review`, data);
  }

  updateReview(data) {
    return axios.put(`${API_BASE_URL}/review`, data);
  }

  deleteReview(data) {
    return axios.delete(`${API_BASE_URL}/review`, {
      data,
    });
  }

  getRatings() {
    return axios.get(`${API_BASE_URL}/ratings`);
  }
}

const movieDataService = new MovieDataService();
export default movieDataService;
