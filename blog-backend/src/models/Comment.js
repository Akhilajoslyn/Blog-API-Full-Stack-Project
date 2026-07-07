/*
====================================
File: Comment.js

Purpose:
Defines Comment Schema and Model
for blog post comments.

Collection:
comments

Used By:
comment.service.js

Features:
- Create Comments
- Update Comments
- Delete Comments
- User Reference
- Post Reference
- Soft Delete
====================================
*/

const mongoose = require("mongoose");

/*
====================================
Comment Schema

Defines the structure and
validation rules for comments
stored in MongoDB.
====================================
*/
const commentSchema = new mongoose.Schema(
    {
        /*
        ====================================
        Comment Text

        Stores the actual comment
        content submitted by a user.

        - Required field
        - Removes extra spaces
        - Minimum 2 characters
        - Maximum 500 characters
        ====================================
        */
        text: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 500
        },

        /*
        ====================================
        User Reference

        Stores the ObjectId of the
        user who created the comment.

        Relationship:
        User (1) → Comments (Many)

        Used with populate() to fetch
        user details.
        ====================================
        */
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        /*
        ====================================
        Post Reference

        Stores the ObjectId of the
        post on which the comment
        was added.

        Relationship:
        Post (1) → Comments (Many)

        Used with populate() to fetch
        post details.
        ====================================
        */
        post: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Post",
            required: true
        },

        /*
        ====================================
        Soft Delete Flag

        false → Active Comment

        true → Deleted Comment

        Prevents permanent data loss
        and supports recovery.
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
            Comment creation time

        updatedAt:
            Last update time
        ====================================
        */
        timestamps: true
    }
);

/*
====================================
Comment Model

Creates 'comments' collection
in MongoDB.

Mongoose automatically converts:

Comment
   ↓
comments
====================================
*/
const Comment = mongoose.model(
    "Comment",
    commentSchema
);

module.exports = Comment;