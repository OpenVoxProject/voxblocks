import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';

/**
 * A grid of prominent links with descriptions, for hub/landing pages.
 *
 * @slot - `<vox-link-hub-item>` elements.
 */
@customElement('vox-link-hub')
export class VoxLinkHub extends LitElement {
  static styles = css`
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
      gap: var(--vox-space-4);
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

/**
 * One link in a `<vox-link-hub>`.
 *
 * Set `target="_blank"` to open the link in a new tab. The item then adds
 * `rel="noreferrer"` (unless `rel` is set), swaps the arrow for an
 * external-link icon, and tells screen readers via `new-tab-label`.
 *
 * @slot - Short description under the link title.
 * @slot icon - Optional icon before the heading, e.g. `<vox-icon>`.
 */
@customElement('vox-link-hub-item')
export class VoxLinkHubItem extends LitElement {
  @property() href = '#';
  @property() heading = '';
  @property() target?: string;
  @property() rel?: string;
  @property({ attribute: 'new-tab-label' }) newTabLabel = '(opens in a new tab)';

  static styles = css`
    :host {
      display: block;
      font-family: var(--vox-font-family-base);
    }

    .icon {
      display: flex;
      flex: none;
    }

    .icon:not(.has-icon) {
      display: none;
    }

    a {
      position: relative;
      display: block;
      height: 100%;
      box-sizing: border-box;
      padding: var(--vox-space-4);
      border-bottom: 2px solid var(--vox-color-divider);
      text-decoration: none;
      transition: border-color var(--vox-transition-base);
    }

    a:hover,
    a:focus-visible {
      border-bottom-color: var(--vox-color-brand-1);
    }

    a:focus-visible {
      outline: 2px solid var(--vox-color-brand-1);
      outline-offset: 2px;
    }

    .heading {
      display: flex;
      align-items: center;
      gap: var(--vox-space-2);
      font-size: 16px;
      font-weight: 600;
      color: var(--vox-color-brand-1);
    }

    .heading svg {
      width: 14px;
      height: 14px;
      transition: transform var(--vox-transition-fast);
    }

    a:hover .heading svg {
      transform: translateX(3px);
    }

    /* The arrow means "onward", not "rightward", so it mirrors with the
       text. Once mirrored, a positive translateX nudges it leftward on
       screen — still "onward" — so the hover offset stays positive. The
       hover rule has to be repeated because the mirroring rule above
       outranks the unprefixed one on specificity. */
    :host(:dir(rtl)) .heading svg {
      transform: scaleX(-1);
    }

    :host(:dir(rtl)) a:hover .heading svg {
      transform: scaleX(-1) translateX(3px);
    }

    /* The external-link icon points "out", not "onward", so it isn't
       mirrored in RTL and nudges diagonally on hover. */
    .heading svg.external,
    :host(:dir(rtl)) .heading svg.external {
      transform: none;
    }
    a:hover .heading svg.external,
    :host(:dir(rtl)) a:hover .heading svg.external {
      transform: translate(2px, -2px);
    }

    @media (prefers-reduced-motion: reduce) {
      .heading svg {
        transition: none;
      }
    }

    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }

    .body {
      margin-top: var(--vox-space-1);
      font-size: 14px;
      line-height: 1.6;
      color: var(--vox-color-text-2);
    }
  `;

  private hasIcon = false;

  private handleIconSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    this.hasIcon = slot.assignedNodes({ flatten: true }).length > 0;
    this.requestUpdate();
  }

  render() {
    const newTab = this.target === '_blank';
    const rel = this.rel ?? (newTab ? 'noreferrer' : undefined);
    const icon = newTab
      ? html`<svg class="external" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
        </svg>`
      : html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>`;

    return html`
      <a href=${this.href} target=${ifDefined(this.target)} rel=${ifDefined(rel)}>
        <span class="heading">
          <span class="icon ${this.hasIcon ? 'has-icon' : ''}" aria-hidden="true">
            <slot name="icon" @slotchange=${this.handleIconSlotChange}></slot>
          </span>
          ${this.heading}
          ${newTab ? html`<span class="visually-hidden"> ${this.newTabLabel}</span>` : ''}
          ${icon}
        </span>
        <span class="body"><slot></slot></span>
      </a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vox-link-hub': VoxLinkHub;
    'vox-link-hub-item': VoxLinkHubItem;
  }
}
