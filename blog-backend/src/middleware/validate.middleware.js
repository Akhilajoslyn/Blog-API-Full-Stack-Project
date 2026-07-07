/*
====================================
File: validate.middleware.js

Purpose:
Validate incoming request data
using Joi schemas before
reaching controllers.

Used By:
- auth.routes.js
- post.routes.js
- comment.routes.js

Benefits:
- Prevents invalid data
- Reduces controller complexity
- Centralized validation logic
- Improves API reliability
====================================
*/

/*
====================================
Validation Middleware Factory

Accepts a Joi schema and returns
an Express middleware function.

Parameters:
schema -> Joi Validation Schema

Returns:
Middleware Function

Example:

validate(registerSchema)

validate(postSchema)

validate(commentSchema)
====================================
*/
const validate = (schema) => {

    return (req, res, next) => {

        /*
        ====================================
        Validate Request Body

        abortEarly: false

        Allows Joi to collect all
        validation errors instead of
        stopping at the first error.
        ====================================
        */
        const { error } =
            schema.validate(
                req.body,
                {
                    abortEarly: false
                }
            );

        /*
        ====================================
        Validation Failed

        Return all validation errors
        in a single response.

        Example:

        {
            "errors": [
                "\"email\" is required",
                "\"password\" is required"
            ]
        }
        ====================================
        */
        if (error) {

            return res.status(400).json({

                success: false,

                errors: error.details.map(
                    err => err.message
                )

            });

        }

        /*
        ====================================
        Validation Passed

        Continue to next middleware
        or controller.
        ====================================
        */
        next();

    };

};

module.exports = validate;