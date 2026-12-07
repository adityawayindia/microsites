const { existsSync } = require('node:fs');

module.exports = function parameterizedFolder(source) {
  const template = source + '-param';
  const assigned = template + '-assigned';
  return existsSync(assigned) ? assigned : template;
};
