import eslintPluginCypress from 'eslint-plugin-cypress';
import eslintPluginTs from '@typescript-eslint/eslint-plugin';
import parserTs from '@typescript-eslint/parser';

export default [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: parserTs,
      parserOptions: {
        project: './tsconfig.json',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': eslintPluginTs,
      cypress: eslintPluginCypress,
    },
    rules: {
      ...eslintPluginTs.configs.recommended.rules,
      ...eslintPluginCypress.configs.recommended.rules,
    },
  },
];
