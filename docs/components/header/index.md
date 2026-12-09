---
title: "Header"
---

# Header

`<vox-header>` is a site header with brand, primary nav, and an actions area.

<div style="margin: 1rem 0; border: 1px solid var(--vox-color-divider); border-radius: 8px; overflow: hidden;">
  <vox-header site-title="OpenVox" href="#">
    <a href="#" aria-current="page">Modules</a>
    <a href="#">Docs</a>
    <a href="#">Blog</a>
    <vox-button slot="actions" size="sm" variant="alt">Sponsor</vox-button>
  </vox-header>
</div>

<vox-code-block language="html">
&lt;vox-header site-title="OpenVox" href="/"&gt;
  &lt;img slot="logo" src="/img/logo.svg" alt="" /&gt;
  &lt;a href="/modules" aria-current="page"&gt;Modules&lt;/a&gt;
  &lt;a href="/docs"&gt;Docs&lt;/a&gt;
  &lt;vox-button slot="actions" size="sm" variant="alt"&gt;Sponsor&lt;/vox-button&gt;
&lt;/vox-header&gt;
</vox-code-block>

## Responsive behavior

The nav links and actions collapse behind a menu button as soon as they no
longer fit on one row beside the brand, so a long nav never wraps onto a second
line. At 768px and below the header always collapses, the same breakpoint
`<vox-sidenav>` uses, so the two switch to mobile mode together.

## API

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `site-title` | `string` | `''` | Brand text |
| `href` | `string` | `/` | Brand link destination |
| `nav-label` | `string` | `Main` | Accessible name for the nav landmark |
| `menu-label` | `string` | `Open menu` | Accessible name for the mobile menu button |
| `close-menu-label` | `string` | `Close menu` | Same, while the menu is open |

| Slot | Description |
| --- | --- |
| `logo` | Brand mark |
| *(default)* | Nav links (`aria-current="page"` marks the active one) |
| `actions` | Right-aligned extras |
