/*
====================================
File: post.routes.js

Purpose:
Defines all blog post-related
API routes.

Used By:
app.js

Routes:
GET    /api/posts
GET    /api/posts/:id
POST   /api/posts
PUT    /api/posts/:id
DELETE /api/posts/:id

Middleware:
- Authentication
- Joi Validation

Calls:
post.controller.js
====================================
*/

const express =
require("express");

const router =
express.Router();

const protect =
require("../middleware/auth.middleware");

const validate =
require("../middleware/validate.middleware");

const {
    postSchema
} =
require("../validators/post.validator");

const postController =
require("../controllers/post.controller");

/*
====================================
Get All Posts Route

Retrieves all active posts.

Features:
- Pagination
- Search
- Author Population

Method:
GET

Endpoint:
/api/posts

Examples:

/api/posts

/api/posts?page=1&limit=10

/api/posts?search=nodejs

Protected Route:
No
====================================
*/
router.get(
    "/",
    postController.getAllPosts
);

//  get my posts

router.get(

"/my-posts",

protect,

postController.getMyPosts

);

/*
====================================
Get Single Post Route

Retrieves a specific post
using its ID.

Method:
GET

Endpoint:
/api/posts/:id

Example:
GET /api/posts/685abc123

Protected Route:
No
====================================
*/
router.get(
    "/:id",
    postController.getPostById
);

/*
====================================
Create Post Route

Creates a new blog post.

Method:
POST

Endpoint:
/api/posts

Protected Route:
Yes

Validation:
postSchema

Request Body:

{
    "title":"Node.js Guide",
    "content":"Complete Node.js tutorial..."
}
====================================
*/
router.post(

    "/",

    // Verify JWT Token
    protect,

    // Validate request body
    validate(postSchema),

    // Call controller
    postController.createPost

);

/*
====================================
Update Post Route

Allows a user to update
their own blog post.

Method:
PUT

Endpoint:
/api/posts/:id

Protected Route:
Yes

Example:
PUT /api/posts/685abc123

Request Body:

{
    "title":"Updated Title",
    "content":"Updated Content"
}
====================================
*/
router.put(

    "/:id",

    // Verify JWT Token
    protect,

    // Call controller
    postController.updatePost

);

/*
====================================
Delete Post Route

Performs soft delete on
a blog post.

Only post owner can delete.

Method:
DELETE

Endpoint:
/api/posts/:id

Protected Route:
Yes

Example:
DELETE /api/posts/685abc123
====================================
*/
router.delete(

    "/:id",

    // Verify JWT Token
    protect,

    // Call controller
    postController.deletePost

);

module.exports =
router;