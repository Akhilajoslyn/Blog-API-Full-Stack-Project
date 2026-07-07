/*
====================================
File: ApiError.js

Purpose:
Custom Error Class used for
application-specific errors.

Used By:
- Services
- Controllers
- Middleware

Handled By:
error.middleware.js

Benefits:
- Consistent error responses
- Custom HTTP status codes
- Centralized error handling
====================================
*/

/*
====================================
ApiError Class

Extends JavaScript's built-in
Error class to include HTTP
status codes and success flag.
====================================
*/
class ApiError extends Error {

    /*
    ====================================
    Constructor

    Parameters:
    statusCode -> HTTP status code

    message -> Error description

    Example:
    throw new ApiError(
        404,
        "User Not Found"
    );
    ====================================
    */
    constructor(
        statusCode,
        message
    ) {

        // Call parent Error constructor
        super(message);

        // HTTP status code
        this.statusCode = statusCode;

        // Indicates operation failure
        this.success = false;
    }
}

module.exports = ApiError;