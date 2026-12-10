import { defineLanguage } from '../tokenizer.js';
import { bash } from './bash.js';

/** POSIX shell snippets: highlighted with the Bash grammar, labeled "Shell". */
export const shell = defineLanguage({
  id: 'shell',
  label: 'Shell',
  aliases: ['sh'],
  rules: bash.rules,
});
