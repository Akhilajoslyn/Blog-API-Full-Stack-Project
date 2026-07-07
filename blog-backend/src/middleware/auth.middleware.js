const jwt =
require("jsonwebtoken");

const User =
require("../models/User");

const ApiError =
require("../utils/ApiError");

const asyncHandler =
require("./asyncHandler");

const protect =
asyncHandler(

async(req,res,next)=>{

    // Get Authorization Header
    const authHeader =
    req.headers.authorization;

    // Check if token exists
    if(
        !authHeader ||
        !authHeader.startsWith(
            "Bearer "
        )
    ){

        throw new ApiError(
            401,
            "Unauthorized"
        );

    }

    // Extract JWT token
    const token =
    authHeader.split(" ")[1];

    let decoded;

    try{

        // Verify JWT token
        decoded =
        jwt.verify(
            token,
            process.env.JWT_SECRET
        );

    }catch(error){

        throw new ApiError(
            401,
            "Token Expired. Please Login Again."
        );

    }

    // Find user from token payload
    const user =
    await User.findById(
        decoded.id
    ).select("-password");

    // Check if user exists
    if(!user){

        throw new ApiError(
            404,
            "User Not Found"
        );

    }

    // Attach user to request
    req.user = user;

    // Continue to controller
    next();

}

);

module.exports =
protect;