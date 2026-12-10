import { defineLanguage, DQ_STRING, HASH_COMMENT, identifierRule, NUMBER, SQ_STRING } from '../tokenizer.js';

const KEYWORDS = new Set([
  'if', 'then', 'elif', 'else', 'fi', 'for', 'while', 'until', 'do', 'done',
  'case', 'esac', 'in', 'function', 'select', 'time', 'return', 'exit',
  'break', 'continue', 'local', 'export', 'readonly', 'declare', 'unset',
  'shift', 'eval', 'exec', 'trap', 'set', 'source', 'alias', 'unalias', 'true', 'false',
]);

export const bash = defineLanguage({
  id: 'bash',
  label: 'Bash',
  rules: [
    { re: HASH_COMMENT, type: 'comment' },
    { re: /\$\{[^}]*\}|\$[A-Za-z_]\w*|\$[0-9@#?$!*_-]/y, type: 'function' },
    { re: DQ_STRING, type: 'string' },
    { re: SQ_STRING, type: 'string' },
    { re: NUMBER, type: 'number' },
    identifierRule(/[A-Za-z_][\w-]*/y, KEYWORDS),
  ],
});
