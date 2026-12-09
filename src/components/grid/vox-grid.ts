import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const DEFAULT_MIN = '240px';

/**
 * A responsive CSS grid container. By default columns auto-fit to the
 * `min` track width. Set `cols` to cap the column count; when `min` is
 * also set, columns wrap once they would be narrower than `min`, so a
 * fixed-column grid still stacks on narrow screens.
 *
 * @slot - Grid items.
 */
@customElement('vox-grid')
export class VoxGrid extends LitElement {
  /**
   * Column count; 0 means auto-fit. On its own it is a fixed count. With
   * `min` it is the maximum, and the grid drops to fewer columns when
   * `min` no longer fits.
   */
  @property({ type: Number }) cols = 0;

  /**
   * Minimum column width. Defaults to 240px when auto-fitting; with
   * `cols` it only applies when set explicitly.
   */
  @property() min?: string;

  @property({ reflect: true }) gap: 'sm' | 'md' | 'lg' = 'md';

  static styles = css`
    :host {
      display: grid;
      gap: var(--_vox-grid-gap);
    }

    :host([gap='sm']) {
      --_vox-grid-gap: var(--vox-space-2);
    }

    :host([gap='md']) {
      --_vox-grid-gap: var(--vox-space-4);
    }

    :host([gap='lg']) {
      --_vox-grid-gap: var(--vox-space-6);
    }
  `;

  updated() {
    const cols = this.cols > 0 ? Math.floor(this.cols) : 0;

    if (cols && this.min) {
      // Each track is at least `min` and at least 1/cols of the row (less
      // gaps), so there are never more than `cols` columns and fewer once
      // `min` no longer fits. auto-fill keeps empty tracks, so a short
      // last row keeps the same column widths as a full one.
      const share = `(100% - ${cols - 1} * var(--_vox-grid-gap, 0px)) / ${cols}`;
      this.style.gridTemplateColumns =
        `repeat(auto-fill, minmax(min(100%, max(${this.min}, ${share})), 1fr))`;
    } else if (cols) {
      this.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    } else {
      this.style.gridTemplateColumns =
        `repeat(auto-fit, minmax(min(${this.min || DEFAULT_MIN}, 100%), 1fr))`;
    }
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vox-grid': VoxGrid;
  }
}
