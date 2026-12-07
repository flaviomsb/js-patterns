const fs = require('node:fs');
const path = require('node:path');

const swcrc = JSON.parse(
  fs.readFileSync(path.join(__dirname, '.swcrc'), 'utf8'),
);

swcrc.jsc = swcrc.jsc ?? {};
swcrc.jsc.experimental = swcrc.jsc.experimental ?? {};
swcrc.jsc.experimental.plugins = [['@swc-contrib/mut-cjs-exports', {}]];

module.exports = {
  testEnvironment: 'node',
  // Indicates which provider should be used to instrument code for coverage
  coverageProvider: 'v8',
  // A map from regular expressions to paths to transformers
  transform: {
    '^.+\\.[t|j]sx?$': ['@swc/jest', swcrc],
  },
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
};
