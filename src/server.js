// TODO: split this up later
const http = require('http');
const { getGreeting } = require('./helper_functions');
const { getData } = require('./dataStuff');

const server = http.createServer((req, res) => {
  console.log('got request', req.url);
  if (req.url == '/') {
    res.end(getGreeting('world'));
  } else if (req.url == '/data') {
    res.end(JSON.stringify(getData('main')));
  } else {
    res.end('not found');
  }
});

server.listen(3000);
console.log('listening on 3000');
