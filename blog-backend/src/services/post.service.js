/*
====================================
File: post.service.js

Purpose:
Contains business logic related
to blog post management.

Used By:
post.controller.js

Responsibilities:
- Create Post
- Get All Posts
- Get Single Post
- Update Post
- Delete Post (Soft Delete)

Features:
- Pagination
- Search
- Populate Author
- Ownership Validation
====================================
*/

const Post = require("../models/Post");

const ApiError = require("../utils/ApiError");

/*
====================================
Create Post

Creates a new blog post and
associates it with the logged-in
user.

Parameters:
- postData
- userId

Returns:
Created Post
====================================
*/
const createPost = async (
    postData,
    userId
) => {

    const {
        title,
        content
    } = postData;

    const post =
        await Post.create({

            title,

            content,

            // Logged-in user becomes author
            author: userId

        });

    return post;
};

/*
====================================
Get All Posts

Features:
- Pagination
- Search
- Populate Author
- Exclude Deleted Posts

Parameters:
- page
- limit
- search

Returns:
Posts with pagination metadata
====================================
*/
const getAllPosts = async (
    page = 1,
    limit = 10,
    search = ""
) => {

    /*
    ====================================
    Base Query

    Retrieve only active posts.
    ====================================
    */
    const query = {

        isDeleted: false

    };

    /*
    ====================================
    Text Search

    Search within title and content.

    Uses MongoDB text index.
    ====================================
    */
    if (search) {

        query.$text = {

            $search: search

        };

    }

    /*
    ====================================
    Pagination Logic

    Example:

    page = 2
    limit = 10

    skip = 10
    ====================================
    */
    const skip =
        (page - 1) * limit;

    const posts =
        await Post.find(query)

            /*
            ====================================
            Populate Author Details

            Replaces ObjectId with:

            {
                name,
                email
            }
            ====================================
            */
            .populate(
                "author",
                "name email"
            )

            .skip(skip)

            .limit(limit)

            // Latest posts first
            .sort({
                createdAt: -1
            });

    /*
    ====================================
    Total Matching Posts

    Used to calculate total pages.
    ====================================
    */
    const totalPosts =
        await Post.countDocuments(
            query
        );

    return {

        posts,

        totalPosts,

        currentPage: page,

        totalPages:
            Math.ceil(
                totalPosts / limit
            )

    };
};

/*
====================================
Get Post By ID

Fetches a single post and
populates author details.

Parameters:
- postId

Returns:
Single Post
====================================
*/
const getPostById = async (postId) => {

    const post = await Post.findOne({

        _id: postId,

        // Exclude deleted posts
        isDeleted: false

    }).populate(
        "author",
        "name email"
    );

    if (!post) {

        throw new ApiError(
            404,
            "Post Not Found"
        );

    }

    return post;
};

/*
====================================
Update Post

Allows only the post owner
to update their post.

Parameters:
- postId
- userId
- updateData

Returns:
Updated Post
====================================
*/
const updatePost = async (

    postId,

    userId,

    updateData

) => {

    const post =
        await Post.findById(postId);

    /*
    ====================================
    Validate Post

    Ensure post exists and
    is not deleted.
    ====================================
    */
    if (!post || post.isDeleted) {

        throw new ApiError(
            404,
            "Post Not Found"
        );

    }

    /*
    ====================================
    Ownership Check

    Only post creator can update.
    ====================================
    */
    if (
        post.author.toString()
        !==
        userId.toString()
    ) {

        throw new ApiError(
            403,
            "You can update only your own posts"
        );

    }

    /*
    ====================================
    Update Fields

    If field not provided,
    retain existing value.
    ====================================
    */
    post.title =
        updateData.title ||
        post.title;

    post.content =
        updateData.content ||
        post.content;

    await post.save();

    return post;
};

/*
====================================
Delete Post

Performs Soft Delete.

Only post owner can delete.

Parameters:
- postId
- userId

Returns:
Nothing
====================================
*/
const deletePost = async (

    postId,

    userId

) => {

    const post =
        await Post.findById(postId);

    /*
    ====================================
    Validate Post

    Ensure post exists and
    is not already deleted.
    ====================================
    */
    if (!post || post.isDeleted) {

        throw new ApiError(
            404,
            "Post Not Found"
        );

    }

    /*
    ====================================
    Ownership Check

    Only post creator can delete.
    ====================================
    */
    if (
        post.author.toString()
        !==
        userId.toString()
    ) {

        throw new ApiError(
            403,
            "You can delete only your own posts"
        );

    }

    /*
    ====================================
    Soft Delete

    Instead of permanently
    removing the document,
    mark it as deleted.
    ====================================
    */
    post.isDeleted = true;

    await post.save();

    return;
};


// Get My Posts

const getMyPosts = async (userId) => {

    const posts =
        await Post.find({

            author: userId,

            isDeleted: false

        })

        .sort({
            createdAt: -1
        });

    return posts;

};


module.exports = {

    createPost,

    getAllPosts,

    getPostById,

    updatePost,

    deletePost,

    getMyPosts

};