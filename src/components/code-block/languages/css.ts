import { BLOCK_COMMENT, defineLanguage, DQ_STRING, identifierRule, SQ_STRING } from '../tokenizer.js';

export const css = defineLanguage({
  id: 'css',
  label: 'CSS',
  rules: [
    { re: BLOCK_COMMENT, type: 'comment' },
    { re: DQ_STRING, type: 'string' },
    { re: SQ_STRING, type: 'string' },
    { re: /@[\w-]+/y, type: 'keyword' },
    { re: /!important/y, type: 'keyword' },
    { re: /#[0-9a-fA-F]{3,8}\b/y, type: 'number' },
    { re: /-?\b\d+\.?\d*[a-zA-Z%]*\b/y, type: 'number' },
    { re: /[a-zA-Z-]+(?=\s*:)/y, type: 'property' },
    identifierRule(/[a-zA-Z-]+/y, new Set()),
  ],
});
