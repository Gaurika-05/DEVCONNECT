# DevConnect - Developer Blog Platform

A fullstack developer blog platform built with Node.js, Express, MongoDB, and EJS.

## Features

- **JWT Authentication**: Register, login, and secure routes.
- **Post CRUD**: Create, read, update, and delete blog posts.
- **Engagement**: Like/Unlike system and commenting.
- **Profile Management**: View and update user profiles.
- **Responsive UI**: Modern dark-themed design using EJS and CSS.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (Protected)
- `PUT /api/posts/:id` - Update post (Owner only)
- `DELETE /api/posts/:id` - Delete post (Owner only)
- `PUT /api/posts/:id/like` - Toggle like (Protected)
- `POST /api/posts/:id/comments` - Add comment (Protected)

## How to Run

1. Clone the repository.
2. Install dependencies: `npm install`.
3. Set up your `.env` file (see `.env.example`).
4. Run the app: `npm run dev`.
5. Open `http://localhost:3000`.

## Thinking Process
This project follows a modular structure to ensure scalability and separation of concerns. The backend is built as a REST API which is then consumed by the EJS server-side rendered pages using the Fetch API for interactive elements like likes and auth. This hybrid approach allows for SEO-friendly content (SSR) with a modern user experience.
