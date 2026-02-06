const WebSocket = require('ws');
const fs = require('fs');

const config = JSON.parse(fs.readFileSync('config.json'));
const PORT = process.env.PORT || config.port;

const wss = new WebSocket.Server({ port: PORT });

let clients = [];

wss.on('connection', (ws) => {
  if (clients.length >= config.maxPlayers) {
    ws.send(JSON.stringify({ type: 'full', message: 'Server full' }));
    ws.close();
    return;
  }

  clients.push(ws);

  ws.on('message', (message) => {
    clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  ws.on('close', () => {
    clients = clients.filter(c => c !== ws);
  });
});

console.log(`Server Alpha NET Z avviato sulla porta ${PORT}`);
