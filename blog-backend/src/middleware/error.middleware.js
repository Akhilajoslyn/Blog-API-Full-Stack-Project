/*
====================================
File: error.middleware.js

Purpose:
Global Error Handling Middleware

Used By:
app.js

Handles:
- Validation Errors
- Authentication Errors
- Authorization Errors
- Database Errors
- Custom ApiError Exceptions
- Unexpected Server Errors

Benefits:
- Centralized Error Handling
- Consistent Error Responses
- Cleaner Controllers & Services
====================================
*/

const ApiError =
require("../utils/ApiError");

/*
====================================
Global Error Handler

Automatically catches errors
forwarded using:

next(error)

or

throw new ApiError()

Parameters:

err  -> Error Object
req  -> Request Object
res  -> Response Object
next -> Next Middleware

Returns:
Standardized Error Response
====================================
*/
// const errorHandler =
// (err, req, res, next) => {

    /*
    ====================================
    Determine HTTP Status Code

    Uses custom status code if
    provided by ApiError.

    Falls back to 500 for
    unexpected errors.
    ====================================
    */
    // const statusCode =
    //     err.statusCode || 500;

    /*
    ====================================
    Determine Error Message

    Uses custom message if available.

    Falls back to generic server
    error message.
    ====================================
    */
    // const message =
    //     err.message ||
    //     "Internal Server Error";

    /*
    ====================================
    Send Error Response

    Example:

    {
        success: false,
        message: "User Not Found"
    }
    ====================================
    */
//     res.status(statusCode).json({

//         success: false,

//         message

//     });

// };

// module.exports =
// errorHandler;


const errorHandler =
(err, req, res, next) => {

    console.log("ERROR:");
    console.log(err);

    const statusCode =
        err.statusCode || 500;

    const message =
        err.message ||
        "Internal Server Error";

    res.status(statusCode).json({

        success: false,

        message

    });

};

module.exports =
errorHandler;