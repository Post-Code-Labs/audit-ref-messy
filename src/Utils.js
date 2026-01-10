/* eslint-disable */
// misc utils

function FormatDate(d) {
  // TODO: use a real date library
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

function clamp(x, min, max) {
  return Math.min(Math.max(x, min), max);
}

module.exports = { FormatDate, clamp };
