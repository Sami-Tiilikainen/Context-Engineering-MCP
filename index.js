const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'application/json'});
  res.end(JSON.stringify({status: 'Context Engineering MCP Online', port: 9001}));
});
server.listen(9001, () => console.log('Context Engineering MCP running on port 9001'));
