# ShopNest Backend

Express/MongoDB REST API for ShopNest.

## Run locally

1. Install Node.js 18+ and MongoDB (or MongoDB Atlas).
2. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
3. `npm install`
4. `npm run seed`
5. `npm run dev`

API: `http://localhost:5000/api`

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` before seeding to create an admin.

## Main endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/:id`
- `POST|PUT|DELETE /api/products/:id` (admin)
- `POST /api/orders`
- `GET /api/orders/mine` (authenticated)
- `GET /api/orders` (admin)
- `PATCH /api/orders/:id/status` (admin)
- `POST /api/newsletter/subscribe`
- `GET /api/health`

Send authenticated requests with `Authorization: Bearer <token>`.

## Deploy

Deploy to Render, Railway, or similar Node hosts. Set environment variables `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `CLIENT_URL`, `NODE_ENV=production`, and `PORT` as required. Run the seed command once against the deployed database. Configure `window.SHOPNEST_API_URL` in the frontend to the deployed `/api` base URL.
