/*
====================================
File: post.controller.js

Purpose:
Handles blog post-related HTTP
requests and responses.

Used By:
post.routes.js

Responsibilities:
- Create Post
- Get All Posts
- Get Single Post
- Update Post
- Delete Post

Features:
- Pagination
- Search
- Standardized Responses

Calls:
post.service.js

Uses:
- asyncHandler
- ApiResponse
====================================
*/

const postService =
require("../services/post.service");

const asyncHandler =
require("../middleware/asyncHandler");

const ApiResponse =
require("../utils/ApiResponse");

/*
====================================
Create Post Controller

Creates a new blog post for
the authenticated user.

Route:
POST /api/posts

Protected Route:
Yes
====================================
*/
const createPost =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Create Post

    Uses:
    - Request Body
    - Logged-in User ID
    ====================================
    */
    const post =
    await postService.createPost(

        req.body,

        req.user._id

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(201).json(

    new ApiResponse(

        true,

        "Post Created Successfully",

        post

    )

    );

}

);

/*
====================================
Get All Posts Controller

Retrieves all active posts.

Features:
- Pagination
- Search

Route:
GET /api/posts

Examples:

/api/posts?page=1&limit=10

/api/posts?search=nodejs
====================================
*/
const getAllPosts =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Extract Query Parameters

    Default Values:
    page = 1
    limit = 10
    search = ""
    ====================================
    */
    const page =
    parseInt(
        req.query.page
    ) || 1;

    const limit =
    parseInt(
        req.query.limit
    ) || 10;

    const search =
    req.query.search || "";

    /*
    ====================================
    Fetch Posts
    ====================================
    */
    const result =
    await postService.getAllPosts(

        page,

        limit,

        search

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Posts Retrieved Successfully",

        result

    )

    );

}

);

/*
====================================
Get Post By ID Controller

Retrieves a single post by ID.

Route:
GET /api/posts/:id

Protected Route:
No
====================================
*/
const getPostById =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Fetch Post By ID
    ====================================
    */
    const post =
    await postService.getPostById(
        req.params.id
    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Post Retrieved Successfully",

        post

    )

    );

}

);

/*
====================================
Update Post Controller

Allows a user to update
their own blog post.

Route:
PUT /api/posts/:id

Protected Route:
Yes
====================================
*/
const updatePost =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Update Post

    Uses:
    - Post ID
    - Logged-in User ID
    - Updated Data
    ====================================
    */
    const post =
    await postService.updatePost(

        req.params.id,

        req.user._id,

        req.body

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Post Updated Successfully",

        post

    )

    );

}

);

/*
====================================
Delete Post Controller

Performs soft delete on
a blog post.

Only post owner can delete.

Route:
DELETE /api/posts/:id

Protected Route:
Yes
====================================
*/
const deletePost =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Delete Post

    Uses:
    - Post ID
    - Logged-in User ID
    ====================================
    */
    await postService.deletePost(

        req.params.id,

        req.user._id

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Post Deleted Successfully"

    )

    );

}

);


// Get My Posts

const getMyPosts =
asyncHandler(

async(req,res)=>{

const posts =
await postService.getMyPosts(

req.user._id

);

return res.status(200).json(

new ApiResponse(

true,

"My Posts Retrieved Successfully",

posts

)

);

}

);

module.exports = {

    createPost,

    getAllPosts,

    getPostById,

    updatePost,

    deletePost,

    getMyPosts

};