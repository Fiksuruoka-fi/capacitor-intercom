const ionic = require('@ionic/eslint-config/recommended');

module.exports = [
  { ignores: ['android/**', 'dist/**', 'ios/**', '.build/**'] },
  ...ionic,
  {
    files: ['src/**/*.ts', 'example-app/capacitor.config.ts'],
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ['example-app/capacitor.config.ts'] },
        tsconfigRootDir: __dirname,
      },
    },
    // Keep the checks that are no longer in the recommended presets.
    rules: {
      'no-class-assign': 'error',
      'no-inner-declarations': 'error',
      'no-with': 'error',
      '@typescript-eslint/adjacent-overload-signatures': 'error',
      '@typescript-eslint/no-empty-function': 'error',
      '@typescript-eslint/no-inferrable-types': 'error',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/prefer-optional-chain': 'error',
    },
  },
];
