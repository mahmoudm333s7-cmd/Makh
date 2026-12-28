/* eslint-env node */
module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  extends: ['eslint:recommended'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  globals: {
    __BUILD_DATE__: 'readonly',
    __HAS_CV__: 'readonly',
  },
  rules: {
    // Core ESLint cannot track JSX component references without eslint-plugin-react.
    'no-unused-vars': 'off',
    'no-console': 'off',
    eqeqeq: ['error', 'always'],
    'no-var': 'error',
    'prefer-const': 'error',
  },
};
