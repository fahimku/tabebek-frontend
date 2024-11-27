import io from 'socket.io-client';

let socket;

export const initializeSocket = () => {
  socket = io('http://localhost:3000', {
    transports: ['websocket'],
    autoConnect: true
  });

  socket.on('connect', () => {
    console.log('Connected to socket server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from socket server');
  });

  return socket;
};

export const joinRoom = (roomId) => {
  if (socket) {
    socket.emit('join_room', roomId);
  }
};

export const sendMessage = (message) => {
  if (socket) {
    socket.emit('send_message', message);
  }
};

export const subscribeToMessages = (callback) => {
  if (socket) {
    socket.on('receive_message', (message) => {
      callback(message);
    });
  }
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
  }
};

export const getSocket = () => socket;
