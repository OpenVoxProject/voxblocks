import { BUILTIN_LANGUAGES } from './languages/index.js';
import { tokenize, type LanguageDefinition, type Token } from './tokenizer.js';

/** Every known `language` value (ids and aliases) mapped to its definition. */
const registry = new Map<string, LanguageDefinition>();
const listeners = new Set<() => void>();

function add(definition: LanguageDefinition): void {
  for (const name of [definition.id, ...(definition.aliases ?? [])]) {
    registry.set(name, definition);
  }
}

BUILTIN_LANGUAGES.forEach(add);

/**
 * Adds a language to every `<vox-code-block>` on the page. Blocks already
 * rendered with that language re-highlight, so it's safe to call after
 * they upgrade.
 *
 * It also replaces a built-in language, but only under the id and aliases
 * the new definition lists: registering `bash` leaves `sh`, `shell` and
 * `zsh` on the built-in grammar.
 *
 * ```js
 * import { registerLanguage } from '@openvoxproject/voxblocks';
 *
 * registerLanguage({
 *   id: 'ini',
 *   label: 'INI',
 *   aliases: ['cfg'],
 *   rules: [
 *     { re: /[;#].+/y, type: 'comment' },
 *     { re: /\[[^\]\n]*\]/y, type: 'tag' },
 *     { re: /[\w.-]+(?=\s*=)/y, type: 'property' },
 *   ],
 * });
 * ```
 *
 * Each rule's regex must be sticky (`y` flag). Rules are tried in order at
 * each position and the first match wins; unmatched text stays plain.
 */
export function registerLanguage(definition: LanguageDefinition): void {
  for (const rule of definition.rules) {
    if (!rule.re.sticky) {
      throw new Error(`vox-code-block: rule ${rule.re} in language "${definition.id}" needs the sticky (y) flag`);
    }
  }
  add(definition);
  listeners.forEach((listener) => listener());
}

/** Calls `listener` whenever a language is registered; returns an unsubscribe function. */
export function onLanguagesChanged(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The header label for `language`: its registered label, or the raw value for unknown languages. */
export function languageLabel(language: string): string {
  return registry.get(language)?.label ?? language;
}

/** Tokenizes `code` for `language`; unrecognized languages render as plain, unhighlighted text. */
export function highlight(code: string, language: string): Token[] {
  const rules = registry.get(language)?.rules;
  return rules?.length ? tokenize(code, rules) : [{ type: 'plain', text: code }];
}
