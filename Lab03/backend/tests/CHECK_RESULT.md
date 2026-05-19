# Lab03 Check Result

## Syntax check

The backend source files are checked using:

```bash
npm run check
```

Equivalent commands:

```bash
node --check server.js
node --check index.js
node --check api/movies.route.js
node --check api/movies.controller.js
node --check api/reviews.controller.js
node --check dao/moviesDAO.js
node --check dao/reviewsDAO.js
```

## Manual API testing plan

Use Insomnia, Postman, VS Code REST Client, or curl to test:

1. `GET /api/v1/movies`
2. `GET /api/v1/movies/ratings`
3. `GET /api/v1/movies/id/:id`
4. `POST /api/v1/movies/review`
5. `PUT /api/v1/movies/review`
6. `DELETE /api/v1/movies/review`

Expected status for successful add/update/delete review:

```json
{
  "status": "success"
}
```

For update/delete, `user_id` must match the `user_id` that created the review.
