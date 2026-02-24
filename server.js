const express = require('express');
const { Server } = require('socket.io');

const app = express();
const tasks = [];

const server = app.listen(process.env.PORT || 8000, () => {
  console.log('Server is running...');
});
const io = new Server(server);

io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);
  socket.emit('updateData', tasks);
});

app.use((req, res) => {
  res.status(404).send({ message: 'Not found...' });
});
