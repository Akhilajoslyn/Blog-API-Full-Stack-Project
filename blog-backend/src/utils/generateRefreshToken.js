/*
====================================
File: generateRefreshToken.js

Purpose:
Generate JWT Refresh Token
for authenticated users.

Used By:
auth.service.js

Features:
- Generates new access tokens
- Supports session management
- Long expiration period
====================================
*/

const jwt =
require("jsonwebtoken");

/*
====================================
Generate Refresh Token

Creates a JWT containing
the authenticated user's ID.

Parameters:
userId -> MongoDB User ID

Returns:
JWT Refresh Token

Example:
generateRefreshToken(
    user._id
);
====================================
*/
const generateRefreshToken =
(userId) => {

    return jwt.sign(

        /*
        ================================
        Payload

        Stores the user's ID
        inside the token.
        ================================
        */
        {
            id: userId
        },

        /*
        ================================
        Refresh Secret Key

        Separate secret key used
        specifically for refresh
        token generation and
        verification.

        Stored securely in .env
        ================================
        */
        process.env.JWT_REFRESH_SECRET,

        /*
        ================================
        Token Options

        Refresh token remains valid
        for 7 days.

        Used to generate new
        access tokens without
        requiring the user to
        log in again.
        ================================
        */
        {
            expiresIn: "7d"
        }
    );
};

module.exports =
generateRefreshToken;