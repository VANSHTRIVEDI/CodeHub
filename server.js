import express from "express";
import http from "http";
import { Server } from "socket.io";
import ACTIONS from "./Action.js";
import path from "path";


const app = express();
const server = http.createServer(app);
const io = new Server(server);


app.use(express.static('dist'));

app.use((req, res) => {
  res.sendFile(path.resolve("dist", "index.html"));
});



const userSocketMap={};

io.on("connection", (socket) => {
  console.log("User connected", socket.id);

  socket.on(ACTIONS.JOIN, ({ groupId, userName }) => {
    userSocketMap[socket.id] = userName;
    socket.join(groupId);

    const clients = getAllConnectedClients(groupId);

    clients.forEach(({ socketId }) => {
      io.to(socketId).emit(ACTIONS.JOINED, {
        clients,
        userName,
        socketId: socket.id,
      });
    });
  });

  socket.on(ACTIONS.CODE_CHANGE, ({ groupId, code }) => {
  socket.in(groupId).emit(ACTIONS.CODE_CHANGE, { code });
   });


  socket.on(ACTIONS.SYNC_CODE, ({ socketId, code }) => {
  io.in(socketId).emit(ACTIONS.CODE_CHANGE, { code });
   });

  // ✅ MOVE THIS INSIDE
  socket.on('disconnecting', () => {
    const rooms = [...socket.rooms];

    rooms.forEach((roomId) => {
      socket.in(roomId).emit(ACTIONS.DISCONNECTED, {
        socketId: socket.id,
        username: userSocketMap[socket.id],
      });
    });

    delete userSocketMap[socket.id];
  });
});

  function getAllConnectedClients(groupId) {

      return Array.from(
          io.sockets.adapter.rooms.get(groupId) || []
      ).map((socketId) => {
          return {
              socketId,
              userName: userSocketMap[socketId],
          };
      });
  }


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("Listening on port", PORT));
