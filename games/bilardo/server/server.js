// Bilardo online oda relay sunucusu (Node + ws).
// Rol: sadece oda kur/katil ve iki oyuncu arasinda mesaj tasir (start/shot/state/place).
// Oyun mantigi istemcidedir; ev sahibi (host) otoriterdir, her atistan sonra durumu gonderir.
// Calistir:  npm i && npm start        (PORT env, varsayilan 8787)
// Render: bu klasoru ayri bir Web Service olarak deploy et, adresi oyunda "Online sunucu"ya gir.
const http = require('node:http');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 8787;
const server = http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200, {'Content-Type':'text/plain'}); res.end('ok'); return; }
  res.writeHead(426, {'Content-Type':'text/plain'}); res.end('Bilardo relay: WebSocket beklenir.');
});
const wss = new WebSocketServer({ server });
const rooms = new Map(); // code -> {host, guest, hostName, guestName}

const codeGen = () => Array.from({length:6}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');
const send = (ws, obj) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); };

wss.on('connection', ws => {
  ws.room = null;
  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (m.t === 'create') {
      let code = codeGen();
      while (rooms.has(code)) code = codeGen();
      rooms.set(code, { host: ws, guest: null, hostName: m.name || '1. Oyuncu' });
      ws.room = code; ws.role = 0;
      send(ws, { t:'joined', room: code });
      return;
    }
    if (m.t === 'join') {
      const room = rooms.get((m.room || '').toUpperCase());
      if (!room) { send(ws, { t:'error', message:'Oda bulunamadı.' }); return; }
      if (room.guest) { send(ws, { t:'error', message:'Oda dolu.' }); return; }
      room.guest = ws; room.guestName = m.name || '2. Oyuncu';
      ws.room = m.room.toUpperCase(); ws.role = 1;
      send(ws, { t:'joined', room: ws.room });
      send(room.host, { t:'peer-joined', name: room.guestName });
      return;
    }
    // diger mesajlar rakip oyuncuya iletilir
    const room = rooms.get(ws.room);
    if (!room) return;
    const peer = ws.role === 0 ? room.guest : room.host;
    if (peer) send(peer, m);
  });
  ws.on('close', () => {
    const room = rooms.get(ws.room);
    if (!room) return;
    const peer = ws.role === 0 ? room.guest : room.host;
    if (peer) send(peer, { t:'peer-left' });
    rooms.delete(ws.room);
  });
});

server.listen(PORT, () => console.log(`Bilardo relay :${PORT} dinleniyor`));
