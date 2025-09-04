const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3000 });

let clients = [];

wss.on('connection', (ws) => {
  ws.on('message', (msg) => {
    const data = JSON.parse(msg);

    if (data.type === 'join') {
      ws.username = data.username;
      ws.room = data.room;
      clients.push(ws);
      console.log(`${ws.username} joined ${ws.room}`);
    }

    // Handle optional room switch (client changes dropdown)
    else if (data.type === 'switch') {
      ws.room = data.room;
      console.log(`${ws.username} switched to ${ws.room}`);
    }

    // Handle message sending
    else if (data.type === 'message') {
      clients.forEach(client => {
        if (
          client.readyState === WebSocket.OPEN &&
          client.room === ws.room
        ) {
          client.send(JSON.stringify({
            type: 'message',
            username: ws.username,
            text: data.text,
            room: ws.room
          }));
        }
      });
    }
  });

  ws.on('close', () => {
    console.log(`${ws.username || 'A user'} disconnected`);
    clients = clients.filter(client => client !== ws);
  });
});

console.log("✅ WebSocket server is running at ws://localhost:3000");
