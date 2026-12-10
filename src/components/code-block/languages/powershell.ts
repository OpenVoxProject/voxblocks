import { defineLanguage, HASH_COMMENT, identifierRule } from '../tokenizer.js';

// PowerShell is case-insensitive throughout, so every set below holds
// lowercase entries and is matched against the lowercased token.

const KEYWORDS = new Set([
  'begin', 'break', 'catch', 'class', 'continue', 'data', 'default', 'do',
  'dynamicparam', 'else', 'elseif', 'end', 'enum', 'exit', 'filter',
  'finally', 'for', 'foreach', 'function', 'hidden', 'if', 'in', 'param',
  'process', 'return', 'static', 'switch', 'throw', 'trap', 'try', 'until',
  'using', 'while', 'workflow',
]);

/** Comparison operators also come in case-sensitive (`-ceq`) and explicitly case-insensitive (`-ieq`) forms. */
const COMPARISON_OPERATORS = [
  'eq', 'ne', 'gt', 'ge', 'lt', 'le', 'like', 'notlike', 'match', 'notmatch',
  'contains', 'notcontains', 'in', 'notin', 'replace', 'split',
];

const OPERATORS = new Set([
  ...COMPARISON_OPERATORS.flatMap((op) => [op, `c${op}`, `i${op}`]),
  'and', 'or', 'not', 'xor', 'band', 'bor', 'bxor', 'bnot', 'shl', 'shr',
  'is', 'isnot', 'as', 'join', 'f',
]);

/**
 * Approved cmdlet verbs (`Get-Verb`), plus the few common built-ins that
 * predate the list (`ForEach-Object`, `Where-Object`, ...). A `Verb-Noun`
 * word only reads as a command when its verb is one of these, so a
 * hyphenated bareword like `openvox-agent` stays plain.
 */
const VERBS = new Set([
  'add', 'clear', 'close', 'copy', 'enter', 'exit', 'find', 'format', 'get',
  'hide', 'join', 'lock', 'move', 'new', 'open', 'optimize', 'pop', 'push',
  'redo', 'remove', 'rename', 'reset', 'resize', 'search', 'select', 'set',
  'show', 'skip', 'split', 'step', 'switch', 'undo', 'unlock', 'watch',
  'connect', 'disconnect', 'read', 'receive', 'send', 'write', 'backup',
  'checkpoint', 'compare', 'compress', 'convert', 'convertfrom', 'convertto',
  'dismount', 'edit', 'expand', 'export', 'group', 'import', 'initialize',
  'limit', 'merge', 'mount', 'out', 'publish', 'restore', 'save', 'sync',
  'unpublish', 'update', 'approve', 'assert', 'build', 'complete', 'confirm',
  'deny', 'deploy', 'disable', 'enable', 'install', 'invoke', 'register',
  'request', 'restart', 'resume', 'start', 'stop', 'submit', 'suspend',
  'uninstall', 'unregister', 'wait', 'debug', 'measure', 'ping', 'repair',
  'resolve', 'test', 'trace', 'block', 'grant', 'protect', 'revoke',
  'unblock', 'unprotect', 'use',
  'foreach', 'where', 'sort', 'tee',
]);

export const powershell = defineLanguage({
  id: 'powershell',
  label: 'PowerShell',
  aliases: ['pwsh', 'ps1'],
  rules: [
    { re: /<#[\s\S]*?#>/y, type: 'comment' },
    { re: HASH_COMMENT, type: 'comment' },
    // Here-strings: the closing quote must start its own line.
    { re: /@"[\s\S]*?\n"@/y, type: 'string' },
    { re: /@'[\s\S]*?\n'@/y, type: 'string' },
    // Backtick is the escape character; a doubled quote is a literal quote.
    { re: /"(?:`[\s\S]|""|[^"`])*"/y, type: 'string' },
    { re: /'(?:''|[^'])*'/y, type: 'string' },
    { re: /\$(?:true|false|null)\b/iy, type: 'keyword' },
    // $var, $env:Path, $script:count, ${odd name}, and the automatic $_ $$ $? $^.
    { re: /\$\{[^}]*\}|\$(?:[A-Za-z_]\w*:)?[A-Za-z_]\w*|\$[$?^]/y, type: 'function' },
    // Splatting: @params.
    { re: /@[A-Za-z_]\w*/y, type: 'function' },
    // Type literals: [string], [Net.ServicePointManager], [List[string]].
    { re: /\[[A-Za-z_][\w.]*(?:\[[\w.,\s]*\])?\]/y, type: 'property' },
    {
      re: /[A-Za-z]+-[A-Za-z]\w*/y,
      type: (text) => (VERBS.has(text.slice(0, text.indexOf('-')).toLowerCase()) ? 'function' : 'plain'),
    },
    {
      re: /-[A-Za-z]\w*/y,
      type: (text) => (OPERATORS.has(text.slice(1).toLowerCase()) ? 'keyword' : 'property'),
    },
    { re: /\b0x[0-9a-f]+\b|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:[kmgtp]b)?\b/iy, type: 'number' },
    identifierRule(/[A-Za-z_]\w*/y, KEYWORDS, { caseInsensitive: true }),
  ],
});
