import { WebSocketServer } from "ws";
const server = new WebSocketServer({
  port: 3001,
});

server.on("connection", (socket) => {
  socket.send("hi you are connected to the server");
});
