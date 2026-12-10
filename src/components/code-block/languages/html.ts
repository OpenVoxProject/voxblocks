import { defineLanguage, DQ_STRING, SQ_STRING } from '../tokenizer.js';

export const html = defineLanguage({
  id: 'html',
  label: 'HTML',
  rules: [
    { re: /<!--[\s\S]*?-->/y, type: 'comment' },
    { re: /<\/?[a-zA-Z][\w:-]*/y, type: 'tag' },
    { re: /[a-zA-Z-][\w-]*(?=\s*=)/y, type: 'property' },
    { re: DQ_STRING, type: 'string' },
    { re: SQ_STRING, type: 'string' },
    { re: /&[\w#]+;/y, type: 'keyword' },
  ],
});
