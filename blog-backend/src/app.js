/*
====================================
File: app.js

Purpose:
Configure Express application,
register middleware and routes,
and handle global errors.

Used By:
server.js

Registers:
- Authentication Routes
- Post Routes
- Comment Routes

Middleware:
- JSON Parser
- CORS
- Helmet
- Morgan
- Global Error Handler
====================================
*/

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes =
require("./routes/auth.routes");

const postRoutes =
require("./routes/post.routes");

const commentRoutes =
require("./routes/comment.routes");

const errorHandler =
require("./middleware/error.middleware");

const app = express();

/*
====================================
Global Middleware
====================================
*/

// Parse incoming JSON request bodies
app.use(express.json());

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Add security-related HTTP headers
app.use(helmet());

// Log incoming requests in development mode
app.use(morgan("dev"));

/*
====================================
Health Check Route

Used to verify that the API
server is running successfully.
====================================
*/
app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message:
            "Blog API Running Successfully"

    });

});

/*
====================================
Application Routes
====================================
*/

// Authentication Routes
app.use(
    "/api/auth",
    authRoutes
);

// Blog Post Routes
app.use(
    "/api/posts",
    postRoutes
);

// Comment Routes
app.use(
    "/api/comments",
    commentRoutes
);

/*
====================================
Global Error Handler

Must always be registered
after all routes.
====================================
*/
app.use(errorHandler);

module.exports = app;