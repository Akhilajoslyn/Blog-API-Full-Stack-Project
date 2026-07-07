/*
====================================
File: rateLimiter.js

Purpose:
Protects the API from abuse
by limiting the number of
requests a client can make
within a specified time window.

Used By:
app.js

Package:
express-rate-limit

Benefits:
- Prevents API abuse
- Reduces brute force attacks
- Protects server resources
- Improves application security
====================================
*/

const rateLimit =
require("express-rate-limit");

/*
====================================
Rate Limiter Middleware

Configuration:

windowMs:
Time window for tracking requests.

max:
Maximum number of requests
allowed within the time window.

message:
Response sent when the
request limit is exceeded.
====================================
*/
const limiter =
rateLimit({

    /*
    ====================================
    Time Window

    15 minutes

    Calculation:
    15 × 60 × 1000

    = 900000 milliseconds
    ====================================
    */
    windowMs:
    15 * 60 * 1000,

    /*
    ====================================
    Maximum Requests

    Allow up to 100 requests
    from a single IP address
    within 15 minutes.
    ====================================
    */
    max: 100,

    /*
    ====================================
    Response Message

    Returned when the client
    exceeds the allowed request
    limit.
    ====================================
    */
    message:
    "Too many requests, please try again later."

});

module.exports =
limiter;