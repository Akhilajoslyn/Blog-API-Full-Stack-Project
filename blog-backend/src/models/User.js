/*
====================================
File: User.js

Purpose:
Defines User Schema and Model
for authentication and user
management.

Collection:
users

Used By:
auth.service.js
auth.middleware.js

Features:
- User Registration
- User Login
- JWT Authentication
- Refresh Token Storage
====================================
*/

const mongoose = require("mongoose");

/*
====================================
User Schema

Defines the structure and
validation rules for user
documents stored in MongoDB.
====================================
*/
const userSchema = new mongoose.Schema(
    {
        /*
        ====================================
        User Full Name

        - Required field
        - Removes extra spaces
        - Minimum 3 characters
        - Maximum 50 characters
        ====================================
        */
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 50
        },

        /*
        ====================================
        User Email

        - Must be unique
        - Converted to lowercase
        - Removes extra spaces
        - Used for login
        ====================================
        */
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        /*
        ====================================
        User Password

        - Required field
        - Minimum length: 6
        - Stored in hashed form
          using bcrypt
        ====================================
        */
        password: {
            type: String,
            required: true,
            minlength: 6
        },

        /*
        ====================================
        Refresh Token

        Stores the latest refresh
        token generated after login.

        Used for:
        - Generating new access tokens
        - Session management
        ====================================
        */
        refreshToken: {
            type: String,
            default: null
        }
    },
    {
        /*
        ====================================
        Automatic Timestamps

        createdAt:
            Document creation time

        updatedAt:
            Last update time
        ====================================
        */
        timestamps: true
    }
);

/*
====================================
User Model

Creates 'users' collection
in MongoDB.

Mongoose automatically converts:

User
 ↓
users
====================================
*/
const User = mongoose.model(
    "User",
    userSchema
);

module.exports = User;