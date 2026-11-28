import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // Витрины, окна и менеджер окон — отдельные слайсы, хотя собирает их одна страница: это границы ответственности, а не переиспользование.
    rules: { 'fsd/insignificant-slice': 'off' },
  },
]);
