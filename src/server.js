// TODO: split this up later
const http = require('http');
const { getGreeting } = require('./helper_functions');

const server = http.createServer((req, res) => {
  console.log('got request', req.url);
  if (req.url == '/') {
    res.end(getGreeting('world'));
  } else {
    res.end('not found');
  }
});

server.listen(3000);
console.log('listening on 3000');
