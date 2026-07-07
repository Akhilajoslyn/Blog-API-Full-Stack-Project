/*
====================================
File: server.js

Purpose:
Application entry point.

Responsibilities:
1. Load environment variables
2. Connect to MongoDB
3. Start Express server

Used By:
Node.js Runtime

Calls:
app.js
config/db.js
====================================
*/

require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

/*
====================================
Start Server

1. Establish MongoDB connection
2. Start Express application

Server starts only after
successful database connection.
====================================
*/
const startServer = async () => {

    try {

        // Connect to MongoDB
        await connectDB();

        // Start Express server
        app.listen(PORT, () => {

            console.log(
                `Server running on port ${PORT}`
            );

        });

    } catch (error) {

        // Log startup errors
        console.error(
            "Server Startup Error:",
            error.message
        );

        process.exit(1);

    }

};

// Initialize application
startServer();