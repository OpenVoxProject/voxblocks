import {
  BLOCK_COMMENT, defineLanguage, DQ_STRING, identifierRule, SLASH_COMMENT, SQ_STRING,
} from '../tokenizer.js';

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'default', 'break', 'continue', 'class', 'extends',
  'super', 'new', 'this', 'import', 'export', 'from', 'as', 'async', 'await',
  'try', 'catch', 'finally', 'throw', 'typeof', 'instanceof', 'in', 'of',
  'yield', 'static', 'get', 'set', 'void', 'delete', 'null', 'undefined',
  'true', 'false', 'public', 'private', 'protected', 'readonly', 'interface',
  'type', 'enum', 'implements', 'namespace', 'declare', 'abstract', 'keyof',
  'satisfies',
]);

export const javascript = defineLanguage({
  id: 'javascript',
  label: 'JavaScript',
  aliases: ['js'],
  rules: [
    { re: SLASH_COMMENT, type: 'comment' },
    { re: BLOCK_COMMENT, type: 'comment' },
    { re: DQ_STRING, type: 'string' },
    { re: SQ_STRING, type: 'string' },
    { re: /`(?:\\.|[^`\\])*`/y, type: 'string' },
    { re: /-?\b0[xXbBoO][0-9a-fA-F]+\b|-?\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/y, type: 'number' },
    identifierRule(/[A-Za-z_$][\w$]*/y, KEYWORDS),
  ],
});
