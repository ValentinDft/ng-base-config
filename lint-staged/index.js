// lint-staged rules for the Husky pre-commit hook. Wire it from a project's
// lint-staged.config.cjs:
//   module.exports = require('@valentindft/ng-base-config/lint-staged');

'use strict';

module.exports = {
  '*.ts': ['eslint --fix', 'prettier --write'],
  '*.html': ['eslint --fix', 'prettier --write'],
  '*.{scss,css}': ['stylelint --fix', 'prettier --write'],
  '*.{json,md}': ['prettier --write'],
};
