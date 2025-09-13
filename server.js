const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const connected = new Set();

io.on('connection', (socket) => {
  connected.add(socket.id);
  io.emit('count', connected.size);

  socket.on('disconnect', () => {
    connected.delete(socket.id);
    io.emit('count', connected.size);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
