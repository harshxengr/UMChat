// import express from "express";
// import { createServer } from "http";
// import createSocketServer from "./socket/socket";

// const app = express();
// const server = createServer(app);

// app.get("/", (req, res) => {
//     res.send("Hello from express");
// });

// createSocketServer(server);

// server.listen(3001, () => {
//     console.log("Server is running on port 3001");
// });

import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
    socket: WebSocket;
    room: string;
}

let allSockets: User[] = [];

wss.on('connection', (socket) => {
    socket.on('message', (message) => {
        // @ts-ignore
        const parsedMessage = JSON.parse(message);

        if (parsedMessage.type == "join") {
            console.log("user joined room " + parsedMessage.payload.roomId);

            allSockets.push({
                socket: socket as unknown as WebSocket,
                room: parsedMessage.payload.roomId
            })
        }

        if (parsedMessage.type == "chat") {

            console.log("user wants to chat");


            const currentUserRoom = allSockets.find((x: any) => x.socket == socket)?.room

            for (let i = 0; i < allSockets.length; i++) {
                if (allSockets[i].room == currentUserRoom) {
                    allSockets[i].socket.send(parsedMessage.payload.message)
                }

            }
        }
    })
})