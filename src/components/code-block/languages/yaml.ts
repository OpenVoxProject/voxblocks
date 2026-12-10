import {
  defineLanguage, DQ_STRING, HASH_COMMENT, identifierRule, NUMBER, quotedPropertyRule, SQ_STRING,
} from '../tokenizer.js';

const KEYWORDS = new Set([
  'true', 'false', 'yes', 'no', 'null', 'on', 'off',
  'True', 'False', 'Yes', 'No', 'Null', 'On', 'Off',
  'TRUE', 'FALSE', 'YES', 'NO', 'NULL', 'ON', 'OFF',
]);

export const yaml = defineLanguage({
  id: 'yaml',
  label: 'YAML',
  aliases: ['yml'],
  rules: [
    { re: HASH_COMMENT, type: 'comment' },
    quotedPropertyRule(DQ_STRING),
    quotedPropertyRule(SQ_STRING),
    { re: /[A-Za-z_][\w .-]*?(?=:(\s|$))/y, type: 'property' },
    { re: /[&*!][A-Za-z_][\w:.]*/y, type: 'function' },
    { re: NUMBER, type: 'number' },
    identifierRule(/[A-Za-z_][\w-]*/y, KEYWORDS),
  ],
});
