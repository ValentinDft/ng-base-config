// Prettier config. Wire it from a project's package.json:
//   "prettier": "@valentindft/ng-base-config/prettier"

'use strict';

module.exports = {
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 100,
  tabWidth: 2,
  semi: true,
  bracketSpacing: true,
  arrowParens: 'always',
  endOfLine: 'lf',
  overrides: [
    {
      files: '*.html',
      options: { parser: 'angular' },
    },
  ],
};
