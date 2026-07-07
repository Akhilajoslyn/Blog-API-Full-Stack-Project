/*
====================================
File: comment.validator.js

Purpose:
Defines Joi validation schema
for comment-related requests.

Used By:
comment.routes.js

Validates:
- Create Comment
- Update Comment

Benefits:
- Prevents invalid comments
- Enforces data consistency
- Centralizes validation rules
====================================
*/

const Joi = require("joi");

/*
====================================
Comment Schema

Validates comment data before
it reaches the controller.

Required Fields:
- text

Validation Rules:
- Minimum length: 2 characters
- Maximum length: 500 characters

Example:

{
    "text":
    "This is a useful article."
}
====================================
*/
const commentSchema = Joi.object({

    /*
    ====================================
    Comment Text

    - Required field
    - Minimum 2 characters
    - Maximum 500 characters
    - Prevents empty or excessively
      large comments
    ====================================
    */
    text: Joi.string()
        .min(2)
        .max(500)
        .required()

});

/*
====================================
Export Validation Schema

Used in routes:

validate(commentSchema)
====================================
*/
module.exports = {

    commentSchema

};