// ESLint config shared by every Angular project. Wire it from a project's
// eslint.config.mjs:
//   import buildConfig from '@valentindft/ng-base-config/eslint';
//   export default buildConfig({ prefix: 'app' });

'use strict';

const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

/**
 * Builds the flat config. Type-aware rules need a valid tsconfig.json in the
 * consuming project, otherwise ESLint fails instead of warning.
 *
 * @param {{ prefix?: string, tsconfigRootDir?: string }} options Selector
 *   prefix, `app` on every project, and the tsconfig lookup root.
 * @returns {object[]} Flat config, ready to export.
 */
module.exports = function ngBaseConfig({ prefix = 'app', tsconfigRootDir = process.cwd() } = {}) {
  return tseslint.config(
    {
      files: ['**/*.ts'],
      extends: [
        eslint.configs.recommended,
        ...tseslint.configs.recommended,
        ...tseslint.configs.stylistic,
        ...angular.configs.tsRecommended,
      ],
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
      processor: angular.processInlineTemplates,
      rules: {
        '@angular-eslint/directive-selector': [
          'error',
          { type: 'attribute', prefix, style: 'camelCase' },
        ],
        '@angular-eslint/component-selector': [
          'error',
          { type: 'element', prefix, style: 'kebab-case' },
        ],
        // No OnPush rule: it is the default since Angular v22, and the
        // convention is to not write it explicitly.
        '@typescript-eslint/no-unused-vars': [
          'warn',
          { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
        ],
        '@typescript-eslint/explicit-function-return-type': 'off',
        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/await-thenable': 'error',
        '@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
        eqeqeq: ['error', 'always'],
        'no-console': 'warn',
      },
    },
    {
      files: ['**/*.html'],
      extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
      rules: {},
    },
    {
      ignores: ['dist/**', '.angular/**', 'coverage/**'],
    },
  );
};
