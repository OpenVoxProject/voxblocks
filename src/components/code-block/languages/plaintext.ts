import { defineLanguage } from '../tokenizer.js';

/** No rules: the code renders unhighlighted, but the header still reads "Plain Text". */
export const plaintext = defineLanguage({ id: 'plaintext', label: 'Plain Text', aliases: ['text'], rules: [] });
