/*
====================================
File: auth.routes.js

Purpose:
Defines all authentication-related
API routes.

Used By:
app.js

Routes:
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh

Middleware:
- Joi Validation

Calls:
auth.controller.js
====================================
*/

const express =
require("express");

const router =
express.Router();

const authController =
require("../controllers/auth.controller");

const validate =
require("../middleware/validate.middleware");

const {
    registerSchema,
    loginSchema
} = require("../validators/auth.validator");

/*
====================================
Register Route

Creates a new user account.

Method:
POST

Endpoint:
/api/auth/register

Validation:
registerSchema

Request Body:

{
    "name":"Akhila",
    "email":"akhila@gmail.com",
    "password":"123456"
}
====================================
*/
router.post(

    "/register",

    // Validate request body
    validate(registerSchema),

    // Call controller
    authController.register

);

/*
====================================
Login Route

Authenticates user and
generates JWT tokens.

Method:
POST

Endpoint:
/api/auth/login

Validation:
loginSchema

Request Body:

{
    "email":"akhila@gmail.com",
    "password":"123456"
}
====================================
*/
router.post(

    "/login",

    // Validate request body
    validate(loginSchema),

    // Call controller
    authController.login

);

/*
====================================
Refresh Token Route

Generates a new access token
using a valid refresh token.

Method:
POST

Endpoint:
/api/auth/refresh

Request Body:

{
    "refreshToken":
    "eyJhbGciOiJIUzI1Ni..."
}
====================================
*/
router.post(

    "/refresh",

    authController.refreshToken

);

module.exports = router;