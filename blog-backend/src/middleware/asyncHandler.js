/*
====================================
File: asyncHandler.js

Purpose:
Wraps asynchronous route handlers
and automatically forwards errors
to Express error middleware.

Used By:
- Controllers
- Middleware

Handled By:
error.middleware.js

Benefits:
- Eliminates repetitive try-catch
- Cleaner controller code
- Centralized error handling
====================================
*/

/*
====================================
Async Handler

Accepts an asynchronous function
(controller or middleware) and
returns a new middleware function.

Parameters:
fn -> Async controller function

Returns:
Express middleware function

Example:

const getUsers = asyncHandler(
    async (req, res) => {
        const users =
            await User.find();

        res.json(users);
    }
);
====================================
*/
const asyncHandler = (fn) => {

    return (req, res, next) => {

        /*
        ====================================
        Execute async function and
        automatically catch any errors.

        If an error occurs, it is passed
        to Express global error handler
        using next(error).
        ====================================
        */
        Promise.resolve(
            fn(req, res, next)
        ).catch(next);

    };

};

module.exports = asyncHandler;