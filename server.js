const http = require('http');
const port = process.env.PORT || 3000;
http.createServer(async (req, res) => {
  if (req.url === '/egress') {
    try {
      const r = await fetch('http://ip-api.com/json/?fields=status,country,city,isp,query,hosting,proxy');
      const j = await r.json();
      res.writeHead(200, {'Content-Type':'application/json'});
      res.end(JSON.stringify(j));
    } catch (e) {
      res.writeHead(502, {'Content-Type':'application/json'});
      res.end(JSON.stringify({error: String(e)}));
    }
    return;
  }
  res.writeHead(200, {'Content-Type':'text/plain'});
  res.end('hello from free-node-app\n');
}).listen(port, () => console.log('listening', port));
