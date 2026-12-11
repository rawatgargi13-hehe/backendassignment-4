
require("dotenv").config();

const express = require("express");
const http = require("http");
const { connectDB } = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const notesRoutes = require("./routes/notesRoutes");
const setupChat = require("./socket/chat");

const app = express();
const server = http.createServer(app);

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Secure Connect Platform API is Running!");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

// Socket.IO setup
setupChat(server);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
