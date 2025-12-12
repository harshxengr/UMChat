import { Server as HTTPServer } from "http";
import { Server as IOServer } from "socket.io";

export default function createSocketServer(httpServer: HTTPServer) {
    const io = new IOServer(httpServer, {
        cors: {
            origin: "http://localhost:3000",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    io.on('connection', (socket) => {
        console.log("User connected", socket.id);

        socket.on('chat message', (msg) => {
            console.log("Message received: ", msg);
            io.emit('chat message: ', msg);
        });

        socket.on('disconnect', (reason) => {
            console.log("User disconnected: ", socket.id, "reason:", reason);
        });
    });
    return io;
}