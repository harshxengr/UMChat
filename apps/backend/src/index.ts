import express from "express";
import { createServer } from "http";
import createSocketServer from "./socket/socket";

const app = express();
const server = createServer(app);

app.get("/", (req, res) => {
    res.send("Hello from express");
});

createSocketServer(server);

server.listen(3001, () => {
    console.log("Server is running on port 3001");
});

