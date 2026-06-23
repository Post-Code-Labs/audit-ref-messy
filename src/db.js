// quick + dirty db layer. swap to a real ORM eventually (TODO)
var sqlite3 = require('sqlite3');
var fs = require('fs');
var path = require('path');

var db = new sqlite3.Database('./app.db');

// home-grown "migrations": exec every .sql file in order. no tracking table,
// no transactions, no rollback, no down migrations. reruns just throw.
function migrate() {
  var dir = path.join(__dirname, '..', 'db', 'migrations');
  var files = fs.readdirSync(dir).sort();
  files.forEach(function (f) {
    console.log('applying', f);
    db.exec(fs.readFileSync(path.join(dir, f), 'utf8'));
  });
}

// string-concatenated query. TODO: injectable, fix before launch (we won't)
function findUser(name) {
  return "SELECT * FROM users WHERE name = '" + name + "'";
}

module.exports = { db, migrate, findUser };
