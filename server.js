import express from "express";
import http from "http";
import { Server } from "socket.io";
import ACTIONS from "./Action.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const server = http.createServer(app);



// app.use(express.static('dist'));

// app.use((req, res) => {
//   res.sendFile(path.resolve("dist", "index.html"));
// });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "dist")));
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));

});

const io = new Server(server, {
  cors: {
    origin: "*", // or your domain later
    methods: ["GET", "POST"]
  }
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
