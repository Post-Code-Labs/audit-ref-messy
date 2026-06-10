// TODO: split this up later
const http = require('http');
const { getGreeting } = require('./helper_functions');
const { getData } = require('./dataStuff');
const { findUser } = require('./db');

const server = http.createServer((req, res) => {
  console.log('got request', req.url);
  if (req.url == '/') {
    res.end(getGreeting('world'));
  } else if (req.url == '/data') {
    res.end(JSON.stringify(getData('main')));
  } else if (req.url.indexOf('/users') == 0) {
    // echoes the raw SQL for now lol
    res.end(findUser(req.url.split('=')[1] || ''));
  } else {
    res.end('not found');
  }
});

server.listen(3000);
console.log('listening on 3000');
