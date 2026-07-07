/*
====================================
File: post.validator.js

Purpose:
Defines Joi validation schema
for blog post-related requests.

Used By:
post.routes.js

Validates:
- Create Post
- Update Post

Benefits:
- Prevents invalid post data
- Ensures data consistency
- Reduces controller validation logic
====================================
*/

const Joi = require("joi");

/*
====================================
Post Schema

Validates blog post data before
it reaches the controller.

Required Fields:
- title
- content

Validation Rules:
- title: 3 to 200 characters
- content: minimum 10 characters

Example:

{
    "title":"Learning MongoDB",
    "content":"MongoDB is a NoSQL database used for modern applications."
}
====================================
*/
const postSchema = Joi.object({

    /*
    ====================================
    Post Title

    - Required field
    - Minimum 3 characters
    - Maximum 200 characters

    Examples:

    Valid:
    "Node.js Guide"

    Invalid:
    "Hi"
    ====================================
    */
    title: Joi.string()
        .min(3)
        .max(200)
        .required(),

    /*
    ====================================
    Post Content

    Main content of the blog post.

    - Required field
    - Minimum 10 characters

    Prevents empty or
    low-quality posts.
    ====================================
    */
    content: Joi.string()
        .min(10)
        .required()

});

/*
====================================
Export Validation Schema

Used in routes:

validate(postSchema)
====================================
*/
module.exports = {

    postSchema

};