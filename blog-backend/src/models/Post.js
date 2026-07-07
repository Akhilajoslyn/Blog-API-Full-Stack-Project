/*
====================================
File: Post.js

Purpose:
Defines Post Schema and Model
for blog post management.

Collection:
posts

Used By:
post.service.js

Features:
- Create Blog Posts
- Search Posts
- Soft Delete
- Author Relationship
====================================
*/

const mongoose = require("mongoose");

/*
====================================
Post Schema

Defines the structure and
validation rules for blog posts.
====================================
*/
const postSchema = new mongoose.Schema(
    {
        /*
        ====================================
        Post Title

        - Required field
        - Removes extra spaces
        - Minimum 3 characters
        - Maximum 200 characters
        ====================================
        */
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 200
        },

        /*
        ====================================
        Post Content

        Main blog content.

        - Required field
        - Minimum length: 10 characters
        ====================================
        */
        content: {
            type: String,
            required: true,
            minlength: 10
        },

        /*
        ====================================
        Post Author Reference

        Stores ObjectId of the user
        who created the post.

        Relationship:
        User (1) → Posts (Many)

        Used with populate() to fetch
        author details.
        ====================================
        */
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        /*
        ====================================
        Soft Delete Flag

        false → Active Post

        true → Deleted Post

        Used instead of permanently
        removing records from database.
        ====================================
        */
        isDeleted: {
            type: Boolean,
            default: false
        }
    },
    {
        /*
        ====================================
        Automatic Timestamps

        createdAt:
            Post creation time

        updatedAt:
            Last update time
        ====================================
        */
        timestamps: true
    }
);

/*
====================================
Text Search Index

Enables fast searching on:

- title
- content

Example:

GET /api/posts?search=mongodb

MongoDB uses this index
instead of scanning every
document in the collection.
====================================
*/
postSchema.index({
    title: "text",
    content: "text"
});

/*
====================================
Post Model

Creates 'posts' collection
in MongoDB.

Mongoose automatically converts:

Post
 ↓
posts
====================================
*/
const Post = mongoose.model(
    "Post",
    postSchema
);

module.exports = Post;