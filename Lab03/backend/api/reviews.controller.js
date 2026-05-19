import ReviewsDAO from "../dao/reviewsDAO.js";

export default class ReviewsController {
  static async apiPostReview(req, res, next) {
    try {
      const movieId = req.body.movie_id;
      const review = req.body.review;
      const name = req.body.name || req.body.user_info?.name || "BuiVoDuyVu";
      const userId = req.body.user_id || req.body.user_info?.id || "22521685";
      const date = new Date();

      const reviewResponse = await ReviewsDAO.addReview(
        movieId,
        { name, _id: userId },
        review,
        date
      );

      res.json({ status: "success", review_response: reviewResponse });
    } catch (e) {
      console.error(`apiPostReview error: ${e}`);
      res.status(500).json({ error: e.toString() });
    }
  }

  static async apiUpdateReview(req, res, next) {
    try {
      const reviewId = req.body.review_id;
      const review = req.body.review;
      const userId = req.body.user_id || "22521685";
      const date = new Date();

      const reviewResponse = await ReviewsDAO.updateReview(
        reviewId,
        userId,
        review,
        date
      );

      if (reviewResponse.modifiedCount === 0) {
        res.status(404).json({
          status: "failed",
          message: "No review updated. Check review_id or user_id."
        });
        return;
      }

      res.json({ status: "success" });
    } catch (e) {
      console.error(`apiUpdateReview error: ${e}`);
      res.status(500).json({ error: e.toString() });
    }
  }

  static async apiDeleteReview(req, res, next) {
    try {
      const reviewId = req.body.review_id;
      const userId = req.body.user_id || "22521685";

      const reviewResponse = await ReviewsDAO.deleteReview(reviewId, userId);

      if (reviewResponse.deletedCount === 0) {
        res.status(404).json({
          status: "failed",
          message: "No review deleted. Check review_id or user_id."
        });
        return;
      }

      res.json({ status: "success" });
    } catch (e) {
      console.error(`apiDeleteReview error: ${e}`);
      res.status(500).json({ error: e.toString() });
    }
  }
}
