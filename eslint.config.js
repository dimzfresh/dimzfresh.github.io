import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

/** Feature-Sliced Design: слой импортирует только нижележащие слои и только через публичный API слайса. */
const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];
const slicedLayers = ['pages', 'widgets', 'features', 'entities'];

const fsdBoundaries = layers.slice(1).map((layer, i) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          ...layers.slice(0, i + 1).map((upper) => ({
            group: [`@/${upper}`, `@/${upper}/*`],
            message: `Слой ${layer} не импортирует вышележащий слой ${upper}.`,
          })),
          {
            group: slicedLayers.map((sliced) => `@/${sliced}/*/*`),
            message: 'Импортируйте слайс через его index.ts.',
          },
        ],
      },
    ],
  },
}));

export default tseslint.config(
  { ignores: ['dist', 'tools'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    extends: [reactHooks.configs.flat['recommended-latest']],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: slicedLayers.map((sliced) => `@/${sliced}/*/*`),
              message: 'Импортируйте слайс через его index.ts.',
            },
          ],
        },
      ],
    },
  },
  ...fsdBoundaries,
  prettier,
);
