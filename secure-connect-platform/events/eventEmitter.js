
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("newMessage", (message) => {
    console.log("EventEmitter logged message:", message);
});

module.exports = eventEmitter;
