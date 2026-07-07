/*
====================================
File: ApiResponse.js

Purpose:
Standardizes API responses
across the application.

Used By:
- Controllers

Benefits:
- Consistent response format
- Cleaner controller code
- Easier frontend integration

Response Format:
{
    success: true,
    message: "Operation Successful",
    data: {}
}
====================================
*/

/*
====================================
ApiResponse Class

Creates a standardized response
object for successful API
operations.
====================================
*/
class ApiResponse {

    /*
    ====================================
    Constructor

    Parameters:

    success:
    Indicates whether the operation
    was successful.

    message:
    Response message sent to client.

    data:
    Response payload.
    Default value is null.

    Example:

    new ApiResponse(
        true,
        "User Registered Successfully",
        user
    )
    ====================================
    */
    constructor(
        success,
        message,
        data = null
    ) {

        // Operation status
        this.success = success;

        // Success message
        this.message = message;

        // Response data
        this.data = data;
    }
}

module.exports = ApiResponse;