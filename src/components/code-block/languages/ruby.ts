import { defineLanguage, DQ_STRING, HASH_COMMENT, identifierRule, NUMBER, SQ_STRING } from '../tokenizer.js';

const KEYWORDS = new Set([
  'def', 'end', 'if', 'elsif', 'else', 'unless', 'while', 'until', 'for',
  'in', 'do', 'class', 'module', 'begin', 'rescue', 'ensure', 'raise',
  'return', 'yield', 'break', 'next', 'redo', 'retry', 'case', 'when',
  'then', 'and', 'or', 'not', 'nil', 'true', 'false', 'self', 'super',
  'require', 'require_relative', 'include', 'extend', 'attr_accessor',
  'attr_reader', 'attr_writer', 'private', 'protected', 'public', 'lambda',
  'proc', 'new',
]);

export const ruby = defineLanguage({
  id: 'ruby',
  label: 'Ruby',
  aliases: ['rb'],
  rules: [
    { re: HASH_COMMENT, type: 'comment' },
    { re: /:[A-Za-z_]\w*[?!]?/y, type: 'string' },
    { re: /@{1,2}[A-Za-z_]\w*|\$[A-Za-z_]\w*/y, type: 'function' },
    { re: DQ_STRING, type: 'string' },
    { re: SQ_STRING, type: 'string' },
    { re: NUMBER, type: 'number' },
    { re: /[A-Z]\w*/y, type: 'property' },
    identifierRule(/[a-z_]\w*[?!]?/y, KEYWORDS),
  ],
});
