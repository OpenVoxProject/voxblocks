import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { PropertyValues } from 'lit';
import { isRtl } from '../../internal/direction.js';

/**
 * Tabbed content:
 *
 * ```html
 * <vox-tabs>
 *   <vox-tab slot="tab" panel="deb" selected>Debian</vox-tab>
 *   <vox-tab slot="tab" panel="rpm">RHEL</vox-tab>
 *   <vox-tab-panel name="deb">...</vox-tab-panel>
 *   <vox-tab-panel name="rpm">...</vox-tab-panel>
 * </vox-tabs>
 * ```
 *
 * @slot tab - `<vox-tab>` elements.
 * @slot - `<vox-tab-panel>` elements.
 * @fires vox-tab-change - When the selected tab changes; `detail.panel` names it.
 */
@customElement('vox-tabs')
export class VoxTabs extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .tablist {
      display: flex;
      gap: var(--vox-space-1);
      border-bottom: 1px solid var(--vox-color-divider);
    }
  `;

  private get tabs(): VoxTab[] {
    return [...this.querySelectorAll<VoxTab>('vox-tab')];
  }

  private get panels(): VoxTabPanel[] {
    return [...this.querySelectorAll<VoxTabPanel>('vox-tab-panel')];
  }

  private sync() {
    const tabs = this.tabs;
    const panels = this.panels;
    if (tabs.length > 0 && !tabs.some((t) => t.selected)) {
      tabs[0].selected = true;
    }
    const selected = tabs.find((t) => t.selected);
    panels.forEach((panel) => {
      panel.active = panel.name === selected?.panel;
    });

    // The roles and ids live on the hosts, which share one tree, so these
    // references resolve; ids inside each shadow root would not.
    tabs.forEach((tab) => {
      tab.ensureId();
      const panel = panels.find((p) => p.name === tab.panel);
      if (panel) {
        panel.ensureId();
        tab.setAttribute('aria-controls', panel.id);
      } else {
        tab.removeAttribute('aria-controls');
      }
    });
    panels.forEach((panel) => {
      const tab = tabs.find((t) => t.panel === panel.name);
      if (tab) {
        panel.setAttribute('aria-labelledby', tab.id);
      } else {
        panel.removeAttribute('aria-labelledby');
      }
    });
  }

  private handleSelect(event: Event) {
    const tab = event.target as VoxTab;
    if (tab.tagName !== 'VOX-TAB') return;
    this.tabs.forEach((t) => (t.selected = t === tab));
    this.sync();
    this.dispatchEvent(
      new CustomEvent('vox-tab-change', {
        detail: { panel: tab.panel },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleKeydown(event: KeyboardEvent) {
    const tabs = this.tabs;
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const target = tabs[event.key === 'Home' ? 0 : tabs.length - 1];
      target.select();
      target.focusTab();
      return;
    }
    // Arrow keys move by what the user sees, not by source order: in RTL
    // the next tab sits to the left, so the two keys trade meanings.
    const forward = isRtl(this) ? -1 : 1;
    const deltas: Record<string, number> = {
      ArrowRight: forward,
      ArrowLeft: -forward,
    };
    const delta = deltas[event.key];
    if (!delta) return;
    event.preventDefault();
    const index = tabs.findIndex((t) => t.selected);
    const next = tabs[(index + delta + tabs.length) % tabs.length];
    next.select();
    next.focusTab();
  }

  render() {
    return html`
      <div
        class="tablist"
        role="tablist"
        @vox-tab-select=${this.handleSelect}
        @keydown=${this.handleKeydown}
      >
        <slot name="tab" @slotchange=${this.sync}></slot>
      </div>
      <slot @slotchange=${this.sync}></slot>
    `;
  }
}

/**
 * Gives a host a page-unique id unless it already has one. Ids must be
 * unique across the page, not just within one tab group.
 */
let nextId = 0;
function ensureHostId(host: HTMLElement, prefix: string) {
  if (!host.id) host.id = `${prefix}-${nextId++}`;
}

/**
 * A tab; `panel` names the `<vox-tab-panel>` it controls. The host itself
 * carries `role="tab"`, so `<vox-tabs>` can point it at its panel by id.
 *
 * @slot - Tab label.
 */
@customElement('vox-tab')
export class VoxTab extends LitElement {
  @property() panel = '';
  @property({ type: Boolean, reflect: true }) selected = false;

  static styles = css`
    :host {
      display: block;
      font-family: var(--vox-font-family-base);
      cursor: pointer;
      user-select: none;
    }

    :host(:focus-visible) {
      outline: 2px solid var(--vox-color-brand-1);
      outline-offset: -2px;
      border-radius: var(--vox-radius-sm);
    }

    .tab {
      display: block;
      padding: var(--vox-space-2) var(--vox-space-4);
      margin-bottom: -1px;
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      color: var(--vox-color-text-2);
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      transition: color var(--vox-transition-fast);
    }

    :host(:hover) .tab {
      color: var(--vox-color-text-1);
    }

    :host([selected]) .tab {
      color: var(--vox-color-brand-1);
      border-bottom-color: var(--vox-color-brand-1);
    }
  `;

  constructor() {
    super();
    this.addEventListener('click', () => this.select());
    this.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.select();
      }
    });
  }

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tab');
    this.ensureId();
  }

  /** @internal */
  ensureId() {
    ensureHostId(this, 'vox-tab');
  }

  select() {
    this.dispatchEvent(
      new CustomEvent('vox-tab-select', { bubbles: true, composed: true }),
    );
  }

  focusTab() {
    this.focus();
  }

  protected willUpdate(changed: PropertyValues<this>) {
    if (changed.has('selected')) {
      this.setAttribute('aria-selected', this.selected ? 'true' : 'false');
      this.tabIndex = this.selected ? 0 : -1;
    }
  }

  render() {
    return html`<span class="tab"><slot></slot></span>`;
  }
}

/**
 * Content shown when the matching `<vox-tab>` is selected. The host itself
 * carries `role="tabpanel"`, so `<vox-tabs>` can name it by its tab's id.
 *
 * @slot - Panel content.
 */
@customElement('vox-tab-panel')
export class VoxTabPanel extends LitElement {
  @property() name = '';
  @property({ type: Boolean, reflect: true }) active = false;

  static styles = css`
    :host {
      display: none;
      font-family: var(--vox-font-family-base);
      font-size: 14px;
      line-height: 1.7;
      color: var(--vox-color-text-2);
      padding: var(--vox-space-4) 0;
    }

    :host([active]) {
      display: block;
    }

    :host(:focus-visible) {
      outline: 2px solid var(--vox-color-brand-1);
      outline-offset: 2px;
      border-radius: var(--vox-radius-sm);
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
    this.ensureId();
  }

  /** @internal */
  ensureId() {
    ensureHostId(this, 'vox-tab-panel');
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vox-tabs': VoxTabs;
    'vox-tab': VoxTab;
    'vox-tab-panel': VoxTabPanel;
  }
}
