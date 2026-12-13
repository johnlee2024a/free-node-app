const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');
const uuid = process.env.UUID;
if (!uuid) { console.error('UUID env missing'); process.exit(1); }
const config = {
  log: { loglevel: 'warning' },
  inbounds: [{
    port: 3000, protocol: 'vless',
    settings: { clients: [{ id: uuid }], decryption: 'none',
      fallbacks: [{ dest: 3001 }] },
    streamSettings: { network: 'ws', wsSettings: { path: '/ws' } }
  }],
  outbounds: [{ protocol: 'freedom' }]
};
fs.writeFileSync('/tmp/config.json', JSON.stringify(config));
const xray = spawn('/usr/local/bin/xray', ['run', '-c', '/tmp/config.json'], { stdio: 'inherit' });
xray.on('exit', c => { console.error('xray exited', c); process.exit(c || 1); });
http.createServer(async (req, res) => {
  if (req.url === '/egress') {
    try {
      const r = await fetch('http://ip-api.com/json/?fields=status,country,city,isp,query,hosting,proxy');
      res.writeHead(200, {'Content-Type':'application/json'});
      res.end(JSON.stringify(await r.json()));
    } catch (e) { res.writeHead(502); res.end(String(e)); }
    return;
  }
  res.writeHead(200, {'Content-Type':'text/plain'});
  res.end('hello from free-node-app\n');
}).listen(3001, () => console.log('fallback http 3001, xray ws 3000'));
