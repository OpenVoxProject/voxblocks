import { defineLanguage } from '../tokenizer.js';
import { javascript } from './javascript.js';

/** Shares the JavaScript grammar, whose keyword list already covers TypeScript's additions. */
export const typescript = defineLanguage({
  id: 'typescript',
  label: 'TypeScript',
  aliases: ['ts'],
  rules: javascript.rules,
});
