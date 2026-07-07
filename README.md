# Blog API Full Stack Project

A full-stack blog application with a RESTful API backend and a React-based frontend. Users can create, read, update, and delete blog posts, with support for authentication and a clean, responsive UI.

## Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose ODM)
- JSON Web Tokens (JWT) for authentication
- bcrypt for password hashing

**Frontend**
- React
- React Router
- Axios (API requests)
- CSS / Tailwind (update based on what you're using)

## Project Structure

```
Blog-API-Full-Stack-Project/
├── blog-backend/       # Express + MongoDB API
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── .env.example
│   └── server.js
├── blog-frontend/       # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
└── README.md
```

## Features

- User authentication (signup/login) with JWT
- Create, edit, and delete blog posts
- View all posts and individual post details
- Protected routes for authenticated actions
- RESTful API design

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- MongoDB (local instance or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Akhilajoslyn/Blog-API-Full-Stack-Project.git
   cd Blog-API-Full-Stack-Project
   ```

2. **Set up the backend**
   ```bash
   cd blog-backend
   npm install
   ```

   Create a `.env` file in `blog-backend/` with the following variables:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

   Start the backend server:
   ```bash
   npm start
   ```

3. **Set up the frontend**
   ```bash
   cd ../blog-frontend
   npm install
   npm start
   ```

The frontend will typically run on `http://localhost:3000` and the backend on `http://localhost:5000` (adjust based on your actual configuration).

## API Endpoints

| Method | Endpoint             | Description                |
|--------|----------------------|----------------------------|
| POST   | `/api/auth/signup`   | Register a new user        |
| POST   | `/api/auth/login`    | Log in an existing user    |
| GET    | `/api/posts`         | Get all blog posts         |
| GET    | `/api/posts/:id`     | Get a single post by ID    |
| POST   | `/api/posts`         | Create a new post (auth)   |
| PUT    | `/api/posts/:id`     | Update a post (auth)       |
| DELETE | `/api/posts/:id`     | Delete a post (auth)       |

*(Update this table to match your actual routes.)*

## Environment Variables

Make sure to never commit your `.env` file. A `.env.example` is provided as a template for required variables.

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License.
