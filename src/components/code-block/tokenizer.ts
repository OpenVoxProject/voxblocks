/**
 * A small, dependency-free syntax tokenizer. It trades completeness for
 * being self-contained (no Prism/highlight.js/Shiki).
 *
 * A language is an ordered list of rules; the first rule whose regex
 * matches at the current position wins, so more specific rules (e.g. "a
 * quoted key before a colon") must be listed before the general-purpose
 * ones they'd otherwise be shadowed by.
 *
 * This module holds only the language-agnostic machinery. The grammars
 * themselves live one per file in `./languages/`.
 */

/** The token kinds `<vox-code-block>` knows how to color. */
export type TokenType =
  | 'plain'
  | 'comment'
  | 'keyword'
  | 'string'
  | 'number'
  | 'function'
  | 'property'
  | 'tag';

export interface Token {
  type: TokenType;
  text: string;
}

/** Picks a token type from the matched text and what follows it. */
export type TypeResolver = (matchText: string, code: string, matchEnd: number) => TokenType;

export interface HighlightRule {
  /** Must be a sticky (`y`) regex, so it only matches at the current position. */
  re: RegExp;
  type: TokenType | TypeResolver;
}

export interface LanguageDefinition<Id extends string = string, Alias extends string = string> {
  /** The primary `language` attribute value, e.g. `powershell`. */
  id: Id;
  /** Shown in the code block's header, e.g. `PowerShell`. */
  label: string;
  /** Other `language` values that resolve to this definition, e.g. `['ps1', 'pwsh']`. */
  aliases?: readonly Alias[];
  /** Ordered rules; an empty list renders the code as plain text. */
  rules: readonly HighlightRule[];
}

/**
 * Identity helper that type-checks a language definition and keeps its
 * id and aliases as literal types, so the built-in set can derive the
 * `CodeBlockLanguage` union instead of maintaining it by hand.
 */
export function defineLanguage<const Id extends string, const Alias extends string = never>(
  definition: LanguageDefinition<Id, Alias>,
): LanguageDefinition<Id, Alias> {
  return definition;
}

export function skipInlineSpace(code: string, from: number): number {
  let j = from;
  while (j < code.length && (code[j] === ' ' || code[j] === '\t')) j++;
  return j;
}

export interface IdentifierRuleOptions {
  /** Match `keywords` regardless of case (the set must hold lowercase entries). */
  caseInsensitive?: boolean;
}

/** Matches an identifier; resolves to `keyword` if it's in `keywords`, `function` if followed by `(`, else `plain`. */
export function identifierRule(
  re: RegExp,
  keywords: ReadonlySet<string>,
  { caseInsensitive = false }: IdentifierRuleOptions = {},
): HighlightRule {
  return {
    re,
    type: (text, code, end) => {
      if (keywords.has(caseInsensitive ? text.toLowerCase() : text)) return 'keyword';
      return code[skipInlineSpace(code, end)] === '(' ? 'function' : 'plain';
    },
  };
}

/** Matches a quoted string; resolves to `property` if it's a key (followed by `:`), else `string`. */
export function quotedPropertyRule(re: RegExp): HighlightRule {
  return {
    re,
    type: (_text, code, end) => (code[skipInlineSpace(code, end)] === ':' ? 'property' : 'string'),
  };
}

/** Regexes shared by several grammars. All sticky, as rules require. */
export const NUMBER = /-?\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/y;
export const DQ_STRING = /"(?:\\.|[^"\\])*"/y;
export const SQ_STRING = /'(?:\\.|[^'\\])*'/y;
export const HASH_COMMENT = /#.*/y;
export const SLASH_COMMENT = /\/\/.*/y;
export const BLOCK_COMMENT = /\/\*[\s\S]*?\*\//y;

function pushToken(tokens: Token[], type: TokenType, text: string): void {
  const last = tokens[tokens.length - 1];
  if (last && last.type === type) {
    last.text += text;
  } else {
    tokens.push({ type, text });
  }
}

/** Runs `rules` over `code`, falling back to a single plain-text token for anything unmatched. */
export function tokenize(code: string, rules: readonly HighlightRule[]): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < code.length) {
    let matched = false;
    for (const rule of rules) {
      rule.re.lastIndex = i;
      const m = rule.re.exec(code);
      if (m && m.index === i && m[0].length > 0) {
        const text = m[0];
        const type = typeof rule.type === 'function' ? rule.type(text, code, i + text.length) : rule.type;
        pushToken(tokens, type, text);
        i += text.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      pushToken(tokens, 'plain', code[i]);
      i++;
    }
  }
  return tokens;
}
