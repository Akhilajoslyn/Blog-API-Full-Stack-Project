/*
====================================
File: comment.service.js

Purpose:
Contains business logic related
to comment management.

Used By:
comment.controller.js

Responsibilities:
- Create Comment
- Get Comments By Post
- Update Comment
- Delete Comment

Interacts With:
- Comment Model
- ApiError Utility
====================================
*/

const Comment =
require("../models/Comment");

const ApiError =
require("../utils/ApiError");

/*
====================================
Create Comment

Creates a new comment for
a specific post.

Parameters:
- commentData
- userId
- postId

Returns:
Created Comment
====================================
*/
const createComment = async (

    commentData,

    userId,

    postId

) => {

    const comment =
        await Comment.create({

            // Comment content
            text:
                commentData.text,

            // User who created comment
            user: userId,

            // Associated blog post
            post: postId

        });

    return comment;
};

/*
====================================
Get Comments By Post

Fetches all active comments
for a specific post.

Features:
- Excludes deleted comments
- Populates user details
- Sorts latest comments first

Parameters:
- postId

Returns:
Comments Array
====================================
*/
const getCommentsByPost =
async (postId) => {

    const comments =
        await Comment.find({

            // Retrieve comments
            // belonging to this post
            post: postId,

            // Ignore soft-deleted comments
            isDeleted: false

        })

        /*
        ====================================
        Populate User Details

        Replaces user ObjectId with:

        {
            name,
            email
        }
        ====================================
        */
        .populate(
            "user",
            "name email"
        )

        // Latest comments first
        .sort({
            createdAt: -1
        });

    return comments;
};

/*
====================================
Update Comment

Allows only the comment owner
to update their comment.

Parameters:
- commentId
- userId
- text

Returns:
Updated Comment
====================================
*/
const updateComment =
async (

    commentId,

    userId,

    text

) => {

    // Find comment by ID
    const comment =
        await Comment.findById(
            commentId
        );

    /*
    ====================================
    Validate Comment

    Ensure comment exists and
    is not soft deleted.
    ====================================
    */
    if (
        !comment ||
        comment.isDeleted
    ) {

        throw new ApiError(
            404,
            "Comment Not Found"
        );

    }

    /*
    ====================================
    Ownership Check

    Only the comment creator
    can update the comment.
    ====================================
    */
    if (
        comment.user.toString()
        !==
        userId.toString()
    ) {

        throw new ApiError(
            403,
            "You can update only your own comment"
        );

    }

    // Update comment text
    comment.text = text;

    await comment.save();

    return comment;
};

/*
====================================
Delete Comment

Performs soft delete.

Only comment owner can delete.

Parameters:
- commentId
- userId

Returns:
Nothing
====================================
*/
const deleteComment =
async (

    commentId,

    userId

) => {

    // Find comment
    const comment =
        await Comment.findById(
            commentId
        );

    /*
    ====================================
    Validate Comment

    Ensure comment exists and
    is not already deleted.
    ====================================
    */
    if (
        !comment ||
        comment.isDeleted
    ) {

        throw new ApiError(
            404,
            "Comment Not Found"
        );

    }

    /*
    ====================================
    Ownership Check

    Only comment owner can
    delete the comment.
    ====================================
    */
    if (
        comment.user.toString()
        !==
        userId.toString()
    ) {

        throw new ApiError(
            403,
            "You can delete only your own comment"
        );

    }

    /*
    ====================================
    Soft Delete

    Instead of removing the
    document permanently,
    mark it as deleted.
    ====================================
    */
    comment.isDeleted = true;

    await comment.save();
};

module.exports = {

    createComment,

    getCommentsByPost,

    updateComment,

    deleteComment

};