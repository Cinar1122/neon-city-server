// Kurulum: npm i ws   |   Çalıştırma: node server.js
const { WebSocketServer } = require('ws');
const wss = new WebSocketServer({ port: process.env.PORT || 8080 });
let n = 0; const P = {};
wss.on('connection', ws => {
  const id = ++n;
  ws.send(JSON.stringify({ t: 'id', id }));
  ws.on('message', d => {
    try {
      const m = JSON.parse(d);
      if (m.t === 'p') P[id] = { n: String(m.n).slice(0, 16), x: +m.x, z: +m.z, r: +m.r, c: m.c ? 1 : 0 };
    } catch {}
  });
  ws.on('close', () => delete P[id]);
});
setInterval(() => {
  const s = JSON.stringify({ t: 's', p: P });
  wss.clients.forEach(c => c.readyState === 1 && c.send(s));
}, 100);
