// Oyun oda relay sunucusu (Node + ws) — Bilardo (2 oyuncu) ve Rulet (2-12 oyuncu) ortak kullanir.
// Rol: oda kur/katil ve odadaki tum oyunculara mesaj tasir (start/shot/state/pull...).
// Oyun mantigi istemcidedir; oda sahibi (host, role=0) otoriterdir.
// Calistir:  npm i && npm start        (PORT env, varsayilan 8787)
// Render: bu klasoru ayri bir Web Service olarak deploy et, adresi oyunda "Online sunucu"ya gir.
const http = require('node:http');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 8787;
const MAX_PLAYERS = 12;
const server = http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200, {'Content-Type':'text/plain'}); res.end('ok'); return; }
  res.writeHead(426, {'Content-Type':'text/plain'}); res.end('Oyun relay: WebSocket beklenir.');
});
const wss = new WebSocketServer({ server });
const rooms = new Map(); // code -> { clients: [ws, ...] } (index = role)

const codeGen = () => Array.from({length:6}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');
const send = (ws, obj) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); };

function addToRoom(ws, code, name) {
  const room = rooms.get(code);
  ws.room = code;
  ws.role = room.clients.length;
  ws.playerName = name;
  room.clients.push(ws);
  send(ws, { t:'joined', room: code, role: ws.role });
  for (const c of room.clients) {
    if (c !== ws) send(c, { t:'peer-joined', role: ws.role, name });
  }
}

wss.on('connection', ws => {
  ws.room = null; ws.role = -1;
  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (m.t === 'create') {
      let code = codeGen();
      while (rooms.has(code)) code = codeGen();
      rooms.set(code, { clients: [] });
      addToRoom(ws, code, m.name || '1. Oyuncu');
      return;
    }
    if (m.t === 'join') {
      const code = (m.room || '').toUpperCase();
      const room = rooms.get(code);
      if (!room) { send(ws, { t:'error', message:'Oda bulunamadı.' }); return; }
      if (room.clients.length >= MAX_PLAYERS) { send(ws, { t:'error', message:'Oda dolu (en fazla 12 oyuncu).' }); return; }
      addToRoom(ws, code, m.name || 'Oyuncu');
      return;
    }
    // diger mesajlar odadaki diger oyunculara iletilir (Bilardo: karsi oyuncuya)
    const room = rooms.get(ws.room);
    if (!room) return;
    for (const c of room.clients) {
      if (c !== ws) send(c, m);
    }
  });
  ws.on('close', () => {
    const room = rooms.get(ws.room);
    if (!room) return;
    room.clients = room.clients.filter(c => c !== ws);
    for (const c of room.clients) send(c, { t:'peer-left', role: ws.role, name: ws.playerName });
    if (room.clients.length === 0) rooms.delete(ws.room);
  });
});

server.listen(PORT, () => console.log(`Oyun relay :${PORT} dinleniyor (max ${MAX_PLAYERS} oyuncu/oda)`));
