import { defineLanguage } from '../tokenizer.js';
import { html } from './html.js';

/** Shares the HTML grammar: tags, attributes, comments, and entities. */
export const xml = defineLanguage({
  id: 'xml',
  label: 'XML',
  rules: html.rules,
});
