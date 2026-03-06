import express from "express";
import { createServer } from "node:http";
import { Server } from 'socket.io';
import { abuseData } from "./data/abuseData.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {origin: "*"}
});

io.on("connection", (socket) => {
    console.log("Someone connected, socket=", socket.id);

    socket.on("send_message", (senderName, message) => {
        console.log("message from client=", message);
        io.emit("receive_message", senderName, message);
    })

    console.log("Clients count=", io.engine.clientsCount);
})

console.log("Clients count=", io.engine.clientsCount);

httpServer.listen(3000, () => {
    console.log("Server running on port 3000");
});