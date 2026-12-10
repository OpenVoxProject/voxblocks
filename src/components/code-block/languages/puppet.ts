import { defineLanguage, DQ_STRING, HASH_COMMENT, identifierRule, NUMBER, SQ_STRING } from '../tokenizer.js';

const KEYWORDS = new Set([
  'class', 'define', 'node', 'inherits', 'if', 'elsif', 'else', 'unless',
  'case', 'and', 'or', 'in', 'undef', 'true', 'false', 'default', 'import',
  'include', 'require', 'contain', 'function', 'type', 'application',
  'produces', 'consumes', 'private', 'return', 'break', 'next', 'each',
  'map', 'filter', 'reduce', 'with',
  'String', 'Integer', 'Boolean', 'Array', 'Hash', 'Optional', 'Enum',
  'Variant', 'Numeric', 'Float', 'Undef', 'Any', 'Pattern', 'Regexp',
  'Sensitive', 'Struct', 'Tuple', 'Type', 'Callable', 'Data', 'Scalar',
]);

export const puppet = defineLanguage({
  id: 'puppet',
  label: 'Puppet',
  aliases: ['pp'],
  rules: [
    { re: HASH_COMMENT, type: 'comment' },
    { re: DQ_STRING, type: 'string' },
    { re: SQ_STRING, type: 'string' },
    { re: /\$[\w:]+/y, type: 'function' },
    { re: /[a-zA-Z_][\w:]*(?=\s*\{)/y, type: 'tag' },
    { re: /[a-z_]\w*(?=\s*=>)/y, type: 'property' },
    { re: NUMBER, type: 'number' },
    identifierRule(/[A-Za-z_][\w:]*/y, KEYWORDS),
  ],
});
