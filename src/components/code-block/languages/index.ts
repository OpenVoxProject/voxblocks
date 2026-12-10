/**
 * The languages `<vox-code-block>` highlights out of the box.
 *
 * To add one to the library:
 *
 *   1. Create `./<id>.ts` exporting a `defineLanguage({ id, label, aliases, rules })`
 *      (see `powershell.ts` for a full example, `json.ts` for a minimal one).
 *      A language that reuses another's grammar under its own label imports
 *      that definition and passes its `rules` (see `typescript.ts`).
 *   2. Import it below and append it to `BUILTIN_LANGUAGES`.
 *   3. Mention it in docs/components/code-block/index.md and add a story.
 *
 * The id and aliases become valid `language` values, the label is shown
 * in the block's header, and the `CodeBlockLanguage` type picks both up
 * automatically: there is no second list to keep in sync.
 *
 * Sites that need a language the library doesn't ship can call
 * `registerLanguage()` at runtime instead (see `../highlighter.ts`).
 */
import type { LanguageDefinition } from '../tokenizer.js';
import { bash } from './bash.js';
import { css } from './css.js';
import { html } from './html.js';
import { javascript } from './javascript.js';
import { json } from './json.js';
import { plaintext } from './plaintext.js';
import { powershell } from './powershell.js';
import { puppet } from './puppet.js';
import { ruby } from './ruby.js';
import { shell } from './shell.js';
import { typescript } from './typescript.js';
import { xml } from './xml.js';
import { yaml } from './yaml.js';
import { zsh } from './zsh.js';

export const BUILTIN_LANGUAGES = [
  plaintext,
  bash, shell, zsh,
  powershell,
  yaml,
  json,
  javascript, typescript,
  css,
  html, xml,
  ruby,
  puppet,
] as const;

type IdsAndAliases<L> = L extends LanguageDefinition<infer Id, infer Alias> ? Id | Alias : never;

/** Every `language` value with built-in highlighting: each language's id and its aliases. */
export type CodeBlockLanguage = IdsAndAliases<(typeof BUILTIN_LANGUAGES)[number]>;
