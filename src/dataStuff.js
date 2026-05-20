// eslint-disable-next-line
var helpers = require('./helper_functions');

let cache = {};

function getData(key) {
  if (cache[key]) return cache[key];
  cache[key] = { key: key, made: Date.now(), label: helpers.getGreeting(key) };
  return cache[key];
}

module.exports = { getData, cache };
