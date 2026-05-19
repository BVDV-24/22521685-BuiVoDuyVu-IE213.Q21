# Lab02 Smoke Test

## 1. Syntax check

```bash
cd Lab02/backend
npm run check
```

Expected result: every JavaScript file passes `node --check`.

## 2. Install and run

```bash
npm install
npm run dev
```

Expected result:

```text
Server is running on http://localhost:3000
Movies endpoint: http://localhost:3000/api/v1/movies
```

## 3. Test API endpoint

```bash
curl http://localhost:3000/api/v1/movies
```

Expected result: JSON response containing these keys:

- `movies`
- `page`
- `filters`
- `entries_per_page`
- `total_results`
