import express from "express";
import { createServer } from "node:http";
import { Server } from 'socket.io';
import { abuseData } from "./data/abuseData.js";
import { Trie } from "./trie.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: {origin:"*"} });

const abuseTrie = new Trie();
for(let word of abuseData) abuseTrie.insertWord(word);

io.on("connection", (socket) => {
    console.log("Someone connected, socket=", socket.id);

    socket.on("send_message", (senderName: string, message: string) => {
        console.log("message from client=", message);

        let finalMessage = "";

        // abuse check logic
        let trimMsg = message.trim();
        let word = "";
        for(let char of trimMsg){   
            if(char != " ") {
                word += char;
            } else {
                let isAbusive = abuseTrie.search(word);
                if(isAbusive) word = word[0] + '*'.repeat(word.length-1);
                finalMessage = finalMessage + word + " ";
                word = "";
            }
        }
        let isAbusive = abuseTrie.search(word);
        if(isAbusive) word = word[0] + '*'.repeat(word.length-1);
        finalMessage = finalMessage + word;
        
        io.emit("receive_message", senderName, finalMessage);
    })

    console.log("Clients count=", io.engine.clientsCount);
})

httpServer.listen(3000, () => {
    console.log("Server running on port 3000");
});