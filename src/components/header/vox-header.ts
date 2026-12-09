import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ICON_PATHS } from '../icon/icon-paths.js';

/**
 * A site header with brand, primary navigation, and an actions area.
 * Nav entries are plain links; mark the current page with
 * `aria-current="page"`. Nav and actions collapse behind a menu button
 * whenever they no longer fit on one row beside the brand, and always at
 * 768px and below (the same breakpoint `vox-sidenav` uses).
 *
 * @slot logo - Brand mark shown before the site title.
 * @slot - Navigation links.
 * @slot actions - Right-aligned extras (buttons, theme toggle, ...).
 */
@customElement('vox-header')
export class VoxHeader extends LitElement {
  /** Site title shown next to the logo. */
  @property({ attribute: 'site-title' }) siteTitle = '';

  /** Where the brand links to. */
  @property() href = '/';

  /** Accessible name for the primary navigation landmark. */
  @property({ attribute: 'nav-label' }) navLabel = 'Main';

  /** Accessible name for the mobile menu button while the menu is closed. */
  @property({ attribute: 'menu-label' }) menuLabel = 'Open menu';

  /** Accessible name for the mobile menu button while the menu is open. */
  @property({ attribute: 'close-menu-label' }) closeMenuLabel = 'Close menu';

  @state() private mobileOpen = false;

  /** True when nav and actions are hidden behind the menu button. */
  @state() private collapsed = false;

  private resizeObserver?: ResizeObserver;
  private narrowQuery?: MediaQueryList;
  private lastWidth = -1;

  static styles = css`
    :host {
      display: block;
      position: relative;
      font-family: var(--vox-font-family-base);
      background-color: var(--vox-color-bg);
      border-bottom: 1px solid var(--vox-color-divider);
    }

    /* Tracks the host's width with a fixed zero height, so the observer
       watching it never fires because the header itself got taller. */
    .sizer {
      position: absolute;
      inset-inline: 0;
      top: 0;
      height: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .header {
      display: flex;
      align-items: center;
      gap: var(--vox-space-6);
      flex-wrap: wrap;
      max-width: 1280px;
      margin: 0 auto;
      padding: var(--vox-space-3) var(--vox-space-6);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: var(--vox-space-2);
      color: var(--vox-color-text-1);
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
    }

    .brand ::slotted(img),
    .brand ::slotted(svg) {
      height: 28px;
      width: auto;
    }

    .menu-toggle {
      display: none;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      margin-inline-start: auto;
      padding: 0;
      background: none;
      border: none;
      border-radius: var(--vox-radius-sm);
      color: var(--vox-color-text-1);
      cursor: pointer;
    }

    .menu-toggle:hover {
      color: var(--vox-color-brand-1);
    }

    .menu-toggle:focus-visible {
      outline: 2px solid var(--vox-color-brand-1);
      outline-offset: 2px;
    }

    .menu-icon {
      width: 22px;
      height: 22px;
    }

    .nav-wrap {
      display: contents;
    }

    nav {
      display: flex;
      align-items: center;
      gap: var(--vox-space-4);
      flex-wrap: wrap;
      flex: 1 1 auto;
    }

    nav ::slotted(a) {
      color: var(--vox-color-text-2);
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: color var(--vox-transition-fast);
    }

    nav ::slotted(a:hover) {
      color: var(--vox-color-brand-1);
    }

    nav ::slotted(a[aria-current='page']) {
      color: var(--vox-color-brand-1);
      font-weight: 600;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: var(--vox-space-3);
    }

    /* Lays everything out on a single row so measure() can tell whether
       it fits. Applied only for the length of one synchronous layout read. */
    .header.measuring,
    .header.measuring nav,
    .header.measuring .actions {
      flex-wrap: nowrap;
      white-space: nowrap;
    }

    .header.measuring > *,
    .header.measuring nav,
    .header.measuring .actions {
      flex: none;
    }

    .header.collapsed .menu-toggle {
      display: inline-flex;
    }

    .header.collapsed .nav-wrap {
      display: none;
      width: 100%;
    }

    .header.collapsed .nav-wrap.open {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: var(--vox-space-4);
      margin-top: var(--vox-space-3);
      padding-top: var(--vox-space-4);
      border-top: 1px solid var(--vox-color-divider);
    }

    .header.collapsed nav {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--vox-space-3);
    }

    .header.collapsed .actions {
      flex-direction: column;
      align-items: stretch;
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.handleOutsideClick);
    this.addEventListener('keydown', this.handleKeydown);
    this.addEventListener('focusout', this.handleFocusOut);
    this.narrowQuery = window.matchMedia('(max-width: 768px)');
    this.narrowQuery.addEventListener('change', this.remeasure);
    document.fonts?.ready.then(this.remeasure);
  }

  firstUpdated() {
    const sizer = this.renderRoot.querySelector('.sizer');
    if (!sizer) return;
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(sizer);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
    this.narrowQuery?.removeEventListener('change', this.remeasure);
    this.lastWidth = -1;
    document.removeEventListener('click', this.handleOutsideClick);
    this.removeEventListener('keydown', this.handleKeydown);
    this.removeEventListener('focusout', this.handleFocusOut);
  }

  private handleOutsideClick = (event: MouseEvent) => {
    if (this.mobileOpen && !event.composedPath().includes(this)) {
      this.mobileOpen = false;
    }
  };

  /** Close the mobile menu once focus tabs past its last item. */
  private handleFocusOut = (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (this.mobileOpen && !(next && this.contains(next))) {
      this.mobileOpen = false;
    }
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.mobileOpen) {
      this.mobileOpen = false;
      this.renderRoot.querySelector<HTMLElement>('.menu-toggle')?.focus();
    }
  };

  private handleResize = (entries: ResizeObserverEntry[]) => {
    const width = entries[entries.length - 1].contentRect.width;
    if (width === this.lastWidth) return;
    this.lastWidth = width;
    this.measure();
  };

  /** Re-check fit after content or fonts change; the width hasn't. */
  private remeasure = () => {
    if (this.isConnected) this.measure();
  };

  /**
   * Decide whether to collapse. Temporarily lays the header out expanded on
   * a single row, reads whether it overflows, and restores the classes, all
   * before the browser paints, so the trial layout is never seen.
   */
  private measure() {
    const header = this.renderRoot.querySelector<HTMLElement>('.header');
    if (!header) return;

    let collapse = this.narrowQuery?.matches ?? false;
    if (!collapse) {
      const wasCollapsed = header.classList.contains('collapsed');
      header.classList.remove('collapsed');
      header.classList.add('measuring');

      const style = getComputedStyle(header);
      const available =
        header.clientWidth -
        parseFloat(style.paddingInlineStart) -
        parseFloat(style.paddingInlineEnd);
      const brand = header.querySelector('.brand')!.getBoundingClientRect();
      const nav = header.querySelector('nav')!.getBoundingClientRect();
      const actions = header.querySelector('.actions')!.getBoundingClientRect();
      const used =
        Math.max(brand.right, nav.right, actions.right) -
        Math.min(brand.left, nav.left, actions.left);
      // Half a pixel of slack absorbs sub-pixel rounding.
      collapse = used > available + 0.5;

      header.classList.remove('measuring');
      header.classList.toggle('collapsed', wasCollapsed);
    }

    this.collapsed = collapse;
    if (!collapse) this.mobileOpen = false;
  }

  private toggleMobileMenu = () => {
    this.mobileOpen = !this.mobileOpen;
  };

  private closeMobileMenu = () => {
    this.mobileOpen = false;
  };

  render() {
    return html`
      <div class="sizer" aria-hidden="true"></div>
      <header class="header${this.collapsed ? ' collapsed' : ''}">
        <a class="brand" href=${this.href}>
          <slot name="logo"></slot>
          ${this.siteTitle ? html`<span>${this.siteTitle}</span>` : nothing}
        </a>
        <button
          type="button"
          class="menu-toggle"
          aria-expanded=${this.mobileOpen ? 'true' : 'false'}
          aria-controls="nav-wrap"
          aria-label=${this.mobileOpen ? this.closeMenuLabel : this.menuLabel}
          @click=${this.toggleMobileMenu}
        >
          <svg
            class="menu-icon"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            ${this.mobileOpen ? ICON_PATHS.close : ICON_PATHS.menu}
          </svg>
        </button>
        <div id="nav-wrap" class="nav-wrap${this.mobileOpen ? ' open' : ''}">
          <nav aria-label=${this.navLabel}>
            <slot
              @click=${this.closeMobileMenu}
              @slotchange=${this.remeasure}
            ></slot>
          </nav>
          <div class="actions">
            <slot name="actions" @slotchange=${this.remeasure}></slot>
          </div>
        </div>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vox-header': VoxHeader;
  }
}
