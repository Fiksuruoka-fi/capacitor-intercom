const ionic = require('@ionic/eslint-config/recommended');

module.exports = [
  { ignores: ['android/**', 'dist/**', 'ios/**', 'example-app/**', '.build/**'] },
  ...ionic,
  {
    files: ['src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
];
