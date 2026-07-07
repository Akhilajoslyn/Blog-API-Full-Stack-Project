/*
====================================
File: generateAccessToken.js

Purpose:
Generate JWT Access Token
for authenticated users.

Used By:
auth.service.js

Features:
- Stores user identity
- Used for authorization
- Expires after 15 minutes
====================================
*/

const jwt =
require("jsonwebtoken");

/*
====================================
Generate Access Token

Creates a JWT containing
the authenticated user's ID.

Parameters:
userId -> MongoDB User ID

Returns:
JWT Access Token

Example:
generateAccessToken(
    user._id
);
====================================
*/
const generateAccessToken =
(userId) => {

    return jwt.sign(

        /*
        ================================
        Payload

        Data stored inside
        the JWT token.
        ================================
        */
        {
            id: userId
        },

        /*
        ================================
        Secret Key

        Used to sign and verify
        the token.
        Stored securely in .env
        ================================
        */
        process.env.JWT_SECRET,

        /*
        ================================
        Token Options

        expiresIn:
        Token validity period.

        After expiration,
        user must generate a
        new access token using
        refresh token.
        ================================
        */
        {
            expiresIn: "7d"
        }
    );
};

module.exports =
generateAccessToken;