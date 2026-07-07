/*
====================================
File: auth.validator.js

Purpose:
Defines Joi validation schemas
for authentication-related
requests.

Used By:
auth.routes.js

Validates:
- User Registration
- User Login

Benefits:
- Prevents invalid input
- Improves data integrity
- Reduces controller validation code
====================================
*/

const Joi = require("joi");

/*
====================================
Register Schema

Validates user registration data.

Required Fields:
- name
- email
- password

Validation Rules:
- name: 3 to 50 characters
- email: valid email format
- password: minimum 6 characters

Example:

{
    "name":"Akhila",
    "email":"akhila@gmail.com",
    "password":"123456"
}
====================================
*/
const registerSchema = Joi.object({

    /*
    ====================================
    User Name

    - Required
    - Minimum 3 characters
    - Maximum 50 characters
    ====================================
    */
    name: Joi.string()
        .min(3)
        .max(50)
        .required(),

    /*
    ====================================
    User Email

    - Required
    - Must follow valid email format
    ====================================
    */
    email: Joi.string()
        .email()
        .required(),

    /*
    ====================================
    User Password

    - Required
    - Minimum length: 6 characters
    ====================================
    */
    password: Joi.string()
        .min(6)
        .required()

});

/*
====================================
Login Schema

Validates user login data.

Required Fields:
- email
- password

Example:

{
    "email":"akhila@gmail.com",
    "password":"123456"
}
====================================
*/
const loginSchema = Joi.object({

    /*
    ====================================
    User Email

    - Required
    - Must be valid email
    ====================================
    */
    email: Joi.string()
        .email()
        .required(),

    /*
    ====================================
    User Password

    - Required
    ====================================
    */
    password: Joi.string()
        .required()

});

/*
====================================
Export Validation Schemas

Used in authentication routes.

Example:

validate(registerSchema)

validate(loginSchema)
====================================
*/
module.exports = {

    registerSchema,

    loginSchema

};