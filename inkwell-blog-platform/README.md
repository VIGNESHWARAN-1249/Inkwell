# InkWell — MERN Blog Platform

A full-stack blogging platform with authentication, post management, comments, likes, bookmarks, search, tags, and an author dashboard.

## Stack
- Frontend: React 18, Vite, React Router, plain CSS
- Backend: Node.js, Express, Mongoose
- Database: MongoDB Atlas or local MongoDB
- Authentication: JWT + bcrypt

## Requirements
- Node.js 18+
- MongoDB database (Atlas or local)

## 1. Configure the backend
Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env`, then set your MongoDB connection string and a long random JWT secret.

```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.example.mongodb.net/inkwell
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Do not put `.env` in GitHub. The included `.gitignore` already excludes it.

Start the API:

```bash
npm run dev
```

API health check: http://localhost:5000/api/health

## 2. Configure the frontend
Open another terminal in `frontend`:

```bash
npm install
```

Create `frontend/.env` from `.env.example` if you deploy the frontend and need a custom API URL. For local development, the default `/api` proxy works.

Start React:

```bash
npm run dev
```

Open http://localhost:5173

## Features
- Register, login, logout, and persistent JWT session
- Create, edit, and delete your own posts
- Rich post fields: title, excerpt, body, category, tags, cover image URL
- Public post feed with search, category filter, tag filter, and pagination
- Post detail pages with comments
- Add and delete your own comments
- Like/unlike posts
- Bookmark/unbookmark posts and view saved posts
- Author profile page and personal dashboard
- Responsive layout, loading states, empty states, and error messages
- API validation, password hashing, protected routes, ownership checks

## Project structure
```text
inkwell-blog-platform/
  backend/
    src/
      config/db.js
      middleware/auth.js
      models/User.js
      models/Post.js
      routes/auth.js
      routes/posts.js
      server.js
    .env.example
    package.json
  frontend/
    src/
      components/
      context/
      pages/
      api.js
      App.jsx
      main.jsx
      styles.css
    index.html
    package.json
    vite.config.js
    .env.example
```

## Deployment notes
- Deploy `backend` as a Node web service and set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`.
- Deploy `frontend` as a static site with build command `npm run build` and output directory `dist`.
- Set `VITE_API_URL` to your deployed backend origin plus `/api`, for example `https://your-api.example.com/api`.
- Add your deployed frontend URL to the backend `CLIENT_URL`.
- Use HTTPS in production.
