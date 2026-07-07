/*
====================================
File: auth.service.js

Purpose:
Contains authentication-related
business logic.

Used By:
auth.controller.js

Responsibilities:
- User Registration
- User Login
- Refresh Access Token

Interacts With:
- User Model
- JWT Utilities
- bcrypt
====================================
*/

const bcrypt =
    require("bcryptjs");

const User =
    require("../models/User");

const ApiError =
    require("../utils/ApiError");

const generateAccessToken =
    require("../utils/generateAccessToken");

const generateRefreshToken =
    require("../utils/generateRefreshToken");

const jwt =
    require("jsonwebtoken");

/*
====================================
Register User

1. Check if email already exists
2. Hash password
3. Create user
4. Return safe user object

Parameters:
userData

Returns:
Created User
====================================
*/
const registerUser =
    async (userData) => {

        const {
            name,
            email,
            password
        } = userData;

        // Check for duplicate email
        const existingUser =
            await User.findOne({
                email
            });

        if (existingUser) {

            throw new ApiError(
                409,
                "User already exists"
            );
        }

        // Hash password before storing
        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        // Create user document
        const user =
            await User.create({

                name,

                email,

                password:
                    hashedPassword
            });

        // Remove sensitive fields
        const safeUser =
            await User.findById(user._id)
                .select(
                    "-password -refreshToken -__v"
                );

        return safeUser;
    };

/*
====================================
Login User

1. Verify email exists
2. Verify password
3. Generate Access Token
4. Generate Refresh Token
5. Save Refresh Token
6. Return user & tokens

Parameters:
userData

Returns:
User + Tokens
====================================
*/
const loginUser =
    async (userData) => {

        const {
            email,
            password
        } = userData;

        // Find user by email
        const user =
            await User.findOne({
                email
            });

        if (!user) {

            throw new ApiError(
                404,
                "User not found"
            );
        }

        // Compare entered password
        // with hashed password
        const isPasswordCorrect =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isPasswordCorrect) {

            throw new ApiError(
                401,
                "Invalid Credentials"
            );
        }

        // Generate short-lived access token
        const accessToken =
            generateAccessToken(
                user._id
            );

        // Generate long-lived refresh token
        const refreshToken =
            generateRefreshToken(
                user._id
            );

        // Store refresh token in database
        user.refreshToken =
            refreshToken;

        await user.save();

        // Exclude sensitive fields
        const safeUser =
            await User.findById(
                user._id
            ).select(
                "-password -refreshToken -__v"
            );

        return {

            user: safeUser,

            accessToken,

            refreshToken

        };
    };

/*
====================================
Refresh Access Token

1. Verify refresh token
2. Find user
3. Validate stored refresh token
4. Generate new access token

Parameters:
refreshToken

Returns:
New Access Token
====================================
*/
const refreshAccessToken =
    async (refreshToken) => {

        // Ensure refresh token exists
        if (!refreshToken) {

            throw new ApiError(
                401,
                "Refresh Token Required"
            );
        }

        /*
        ====================================
        Verify Refresh Token

        Decodes payload and validates
        token signature.
        ====================================
        */
        const decoded =
            jwt.verify(
                refreshToken,
                process.env.JWT_REFRESH_SECRET
            );

        /*
        ====================================
        Debug Logs

        Useful during development.

        Remove or replace with a logger
        in production environments.
        ====================================
        */
        console.log("Decoded:");
        console.log(decoded);

        const user =
            await User.findById(decoded.id);

        console.log("DB Refresh Token:");
        console.log(user.refreshToken);

        console.log("Request Refresh Token:");
        console.log(refreshToken);

        /*
        ====================================
        Validate Refresh Token

        Ensures:
        1. User exists
        2. Token matches the one
           stored in database
        ====================================
        */
        if (
            !user ||
            user.refreshToken !== refreshToken
        ) {

            throw new ApiError(
                401,
                "Invalid Refresh Token"
            );
        }

        // Generate new access token
        const accessToken =
            generateAccessToken(
                user._id
            );

        return {
            accessToken
        };
    };

module.exports = {

    registerUser,

    loginUser,

    refreshAccessToken

};