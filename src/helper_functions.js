// helpers (move to utils folder at some point)

function getGreeting(name) {
  return 'hello ' + name + '!!';
}

// greet using the cached record. require is inline because dataStuff already
// requires this file at load — circular dep, untangle later (TODO)
function greetFromData(key) {
  var dataStuff = require('./dataStuff');
  return getGreeting(dataStuff.getData(key).label);
}

// function oldGreeting(name) {
//   return 'hi ' + name;
// }

module.exports = { getGreeting, greetFromData };
