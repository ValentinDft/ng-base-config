// Stylelint config. Wire it from a project's stylelint.config.cjs:
//   module.exports = require('@valentindft/ng-base-config/stylelint');

'use strict';

module.exports = {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // BEM: one element level and one modifier level, nothing deeper.
    'selector-class-pattern': [
      '^[a-z][a-z0-9-]*(__[a-z][a-z0-9-]*)?(--[a-z][a-z0-9-]*)?$',
      { message: 'Selector must follow BEM convention (block__element--modifier)' },
    ],
    // Too noisy inside encapsulated Angular component styles.
    'no-descending-specificity': null,
    // Allows native SCSS at-rules (@use, @forward).
    'scss/at-rule-no-unknown': true,
    'import-notation': 'string',
    'no-empty-source': null,
  },
};
