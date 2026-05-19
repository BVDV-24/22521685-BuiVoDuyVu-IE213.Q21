import mongodb from "mongodb";

const ObjectId = mongodb.ObjectId;
let reviews;

export default class ReviewsDAO {
  static async injectDB(conn) {
    if (reviews) {
      return;
    }

    try {
      reviews = await conn.db(process.env.MOVIEREVIEWS_NS).collection("reviews");
    } catch (e) {
      console.error(`Unable to establish collection handles in ReviewsDAO: ${e}`);
    }
  }

  static async addReview(movieId, user, review, date) {
    try {
      const reviewDoc = {
        movie_id: new ObjectId(movieId),
        name: user.name,
        user_id: user._id,
        review,
        date
      };

      return await reviews.insertOne(reviewDoc);
    } catch (e) {
      console.error(`Unable to post review: ${e}`);
      return { error: e.toString() };
    }
  }

  static async updateReview(reviewId, userId, review, date) {
    try {
      return await reviews.updateOne(
        {
          _id: new ObjectId(reviewId),
          user_id: userId
        },
        {
          $set: {
            review,
            date
          }
        }
      );
    } catch (e) {
      console.error(`Unable to update review: ${e}`);
      return { error: e.toString(), modifiedCount: 0 };
    }
  }

  static async deleteReview(reviewId, userId) {
    try {
      return await reviews.deleteOne({
        _id: new ObjectId(reviewId),
        user_id: userId
      });
    } catch (e) {
      console.error(`Unable to delete review: ${e}`);
      return { error: e.toString(), deletedCount: 0 };
    }
  }
}
