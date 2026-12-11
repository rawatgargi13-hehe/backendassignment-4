
const { Server } = require("socket.io");
const eventEmitter = require("../events/eventEmitter");

const setupChat = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "*"
        }
    });

    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        socket.on("chatMessage", (message) => {
            console.log("Message received:", message);

            eventEmitter.emit("newMessage", message);

            io.emit("chatMessage", message);
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });

    return io;
};

module.exports = setupChat;
