
import { WebSocket, WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 }); // web socket server instance

console.log('ws server on port 8080');


interface User {
    room: string;
    message: string;
}

// let allSockets: User[] = [];

wss.on('connection', (ws: WebSocket) => { // handles new client connection
    console.log('New Client connected');

    ws.send(JSON.stringify({
        room: 'red',
        message: 'Welcome to room'
    }))
    
    ws.on('message', (message: Buffer) => {

        const stringMsg = message.toString();

        try {
            let jsonMsg: User = JSON.parse(stringMsg);

            console.log(`Received Msg ${jsonMsg.room}: ${jsonMsg.message}`);
        } catch (error) {
            console.error('Received malformed message, skipping broadcast.');
            return;
        }
        

        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(stringMsg)
            }
        })
        
        ws.send(JSON.stringify({
            status: "ok",
            response: "Message Recienved"
        }))
    })

    ws.on('close', () => {
        console.log('client disconnected');
        
    })

    // socket.on('message', (message) => {
    //     // @ts-ignore
    //     const parsedMessage = JSON.parse(message);

    //     if (parsedMessage.type == "join") {
    //         console.log("user joined room " + parsedMessage.payload.roomId);

    //         allSockets.push({
    //             socket: socket as unknown as WebSocket,
    //             room: parsedMessage.payload.roomId
    //         })
    //     }

    //     if (parsedMessage.type == "chat") {

    //         console.log("user wants to chat");


    //         const currentUserRoom = allSockets.find((x: any) => x.socket == socket)?.room

    //         for (let i = 0; i < allSockets.length; i++) {
    //             if (allSockets[i].room == currentUserRoom) {
    //                 allSockets[i].socket.send(parsedMessage.payload.message)
    //             }

    //         }
    //     }
    // })
})