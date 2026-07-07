/*
====================================
File: db.js

Purpose:
Establish connection between
Node.js application and MongoDB.

Used By:
server.js

Uses:
Mongoose ODM

Environment Variable:
MONGO_URI
====================================
*/

const mongoose = require("mongoose");

/*
====================================
Connect MongoDB Database

1. Reads MongoDB connection URL
   from environment variables.
2. Establishes connection using
   Mongoose.
3. Logs successful connection.
4. Stops application if
   connection fails.

Returns:
MongoDB Connection
====================================
*/
const connectDB = async () => {

    try {

        // Establish connection to MongoDB
        const connection =
            await mongoose.connect(
                process.env.MONGO_URI
            );

        // Display connected host information
        console.log(
            `MongoDB Connected: ${connection.connection.host}`
        );

    } catch (error) {

        // Log connection failure details
        console.error(
            "MongoDB Connection Error:",
            error.message
        );

        // Terminate application if database
        // connection cannot be established
        process.exit(1);
    }
};

module.exports = connectDB;