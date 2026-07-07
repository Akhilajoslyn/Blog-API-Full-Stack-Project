/*
====================================
File: comment.controller.js

Purpose:
Handles comment-related HTTP
requests and responses.

Used By:
comment.routes.js

Responsibilities:
- Create Comment
- Get Comments By Post
- Update Comment
- Delete Comment

Calls:
comment.service.js

Uses:
- asyncHandler
- ApiResponse
====================================
*/

const commentService =
require("../services/comment.service");

const asyncHandler =
require("../middleware/asyncHandler");

const ApiResponse =
require("../utils/ApiResponse");

/*
====================================
Create Comment Controller

Creates a new comment for
a specific blog post.

Route:
POST /api/comments/:postId

Protected Route:
Yes
====================================
*/
const createComment =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Create Comment

    Uses:
    - Request Body
    - Logged-in User ID
    - Post ID from URL
    ====================================
    */
    const comment =
    await commentService.createComment(

        req.body,

        req.user._id,

        req.params.postId

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(201).json(

    new ApiResponse(

        true,

        "Comment Created Successfully",

        comment

    )

    );

}

);

/*
====================================
Get Comments Controller

Retrieves all comments
for a specific post.

Route:
GET /api/comments/:postId

Protected Route:
No
====================================
*/
const getCommentsByPost =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Fetch Comments By Post ID
    ====================================
    */
    const comments =
    await commentService.getCommentsByPost(

        req.params.postId

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Comments Retrieved Successfully",

        comments

    )

    );

}

);

/*
====================================
Update Comment Controller

Allows users to update
their own comments.

Route:
PUT /api/comments/:commentId

Protected Route:
Yes
====================================
*/
const updateComment =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Update Comment

    Uses:
    - Comment ID
    - Logged-in User ID
    - Updated Comment Text
    ====================================
    */
    const comment =
    await commentService.updateComment(

        req.params.commentId,

        req.user._id,

        req.body.text

    );

    /*
    ====================================
    Return Success Response
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Comment Updated Successfully",

        comment

    )

    );

}

);

/*
====================================
Delete Comment Controller

Performs soft delete on
a comment.

Only comment owner can delete.

Route:
DELETE /api/comments/:commentId

Protected Route:
Yes
====================================
*/
const deleteComment =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Delete Comment

    Uses:
    - Comment ID
    - Logged-in User ID
    ====================================
    */
    await commentService.deleteComment(

        req.params.commentId,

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

        "Comment Deleted Successfully"

    )

    );

}

);

module.exports = {

    createComment,

    getCommentsByPost,

    updateComment,

    deleteComment

};