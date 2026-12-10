import { defineLanguage, DQ_STRING, identifierRule, NUMBER, quotedPropertyRule } from '../tokenizer.js';

export const json = defineLanguage({
  id: 'json',
  label: 'JSON',
  rules: [
    quotedPropertyRule(DQ_STRING),
    { re: NUMBER, type: 'number' },
    identifierRule(/[A-Za-z_]\w*/y, new Set(['true', 'false', 'null'])),
  ],
});
