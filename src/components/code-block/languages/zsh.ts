import { defineLanguage } from '../tokenizer.js';
import { bash } from './bash.js';

/** Zsh snippets: highlighted with the Bash grammar, labeled "Zsh". */
export const zsh = defineLanguage({
  id: 'zsh',
  label: 'Zsh',
  rules: bash.rules,
});
