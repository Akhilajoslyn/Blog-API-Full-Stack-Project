/*
====================================
File: auth.controller.js

Purpose:
Handles authentication-related
HTTP requests and responses.

Used By:
auth.routes.js

Responsibilities:
- Register User
- Login User
- Generate New Access Token

Calls:
auth.service.js

Uses:
- asyncHandler
- ApiResponse
====================================
*/

const authService =
require("../services/auth.service");

const asyncHandler =
require("../middleware/asyncHandler");

const ApiResponse =
require("../utils/ApiResponse");

/*
====================================
Register Controller

Handles user registration request.

Flow:
1. Receive request data
2. Call registration service
3. Return success response

Route:
POST /api/auth/register
====================================
*/
const register = asyncHandler(

    async (req, res) => {

        // Create new user
        const user =
            await authService.registerUser(
                req.body
            );

        // Send success response
        return res.status(201).json(

            new ApiResponse(
                true,
                "User Registered Successfully",
                user
            )

        );

    }

);

/*
====================================
Login Controller

Handles user login request.

Flow:
1. Verify credentials
2. Generate tokens
3. Return user data & tokens

Route:
POST /api/auth/login
====================================
*/
const login = asyncHandler(

    async (req, res) => {

        // Authenticate user
        const result =
            await authService.loginUser(
                req.body
            );

        // Send success response
        return res.status(200).json(

            new ApiResponse(
                true,
                "Login Successful",
                result
            )

        );

    }

);

/*
====================================
Refresh Token Controller

Generates a new access token
using a valid refresh token.

Flow:
1. Extract refresh token
2. Verify token
3. Generate new access token
4. Return new access token

Route:
POST /api/auth/refresh
====================================
*/
const refreshToken =
asyncHandler(

async(req,res)=>{

    /*
    ====================================
    Extract Refresh Token
    from Request Body
    ====================================
    */
    const { refreshToken } =
    req.body;

    /*
    ====================================
    Generate New Access Token
    ====================================
    */
    const result =
    await authService
    .refreshAccessToken(
        refreshToken
    );

    /*
    ====================================
    Return New Access Token
    ====================================
    */
    return res.status(200).json(

    new ApiResponse(

        true,

        "Access Token Generated",

        result

    )

    );

}

);

module.exports = {

    register,

    login,

    refreshToken

};