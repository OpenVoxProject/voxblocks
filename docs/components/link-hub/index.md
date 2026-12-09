---
title: "Link Hub"
---

# Link Hub

`<vox-link-hub>` is a grid of prominent links with descriptions, for hub and landing pages.

<div style="margin: 1rem 0;">
  <vox-link-hub>
    <vox-link-hub-item href="#" heading="Getting started">
      <vox-icon slot="icon" name="book" size="sm"></vox-icon>
      Install OpenVox and apply your first manifest.
    </vox-link-hub-item>
    <vox-link-hub-item href="#" heading="Module development">
      <vox-icon slot="icon" name="module" size="sm"></vox-icon>
      Write, test, and publish community modules.
    </vox-link-hub-item>
    <vox-link-hub-item href="#" heading="Governance">
      <vox-icon slot="icon" name="ballot" size="sm"></vox-icon>
      How decisions get made in OpenVox.
    </vox-link-hub-item>
  </vox-link-hub>
</div>

<vox-code-block language="html">
&lt;vox-link-hub&gt;
  &lt;vox-link-hub-item href="/start" heading="Getting started"&gt;
    &lt;vox-icon slot="icon" name="book" size="sm"&gt;&lt;/vox-icon&gt;
    Install OpenVox and apply your first manifest.
  &lt;/vox-link-hub-item&gt;
&lt;/vox-link-hub&gt;
</vox-code-block>

## Links that open in a new tab

Set `target="_blank"` on an item that leads off-site. The item adds `rel="noreferrer"`, swaps the arrow for an external-link icon, and appends "(opens in a new tab)" for screen readers. Set `rel` yourself to override the default, and `new-tab-label` to translate the announcement.

<div style="margin: 1rem 0;">
  <vox-link-hub>
    <vox-link-hub-item href="https://github.com/OpenVoxProject" target="_blank" heading="GitHub">
      <vox-icon slot="icon" name="github" size="sm"></vox-icon>
      Browse the source and open issues.
    </vox-link-hub-item>
    <vox-link-hub-item href="https://voxpupuli.org/openvox/" target="_blank" heading="OpenVox">
      <vox-icon slot="icon" name="book" size="sm"></vox-icon>
      Read about the project.
    </vox-link-hub-item>
  </vox-link-hub>
</div>

<vox-code-block language="html">
&lt;vox-link-hub-item href="https://github.com/OpenVoxProject" target="_blank" heading="GitHub"&gt;
  Browse the source and open issues.
&lt;/vox-link-hub-item&gt;
</vox-code-block>

## API

`<vox-link-hub-item>`; the default slot holds the description, and the `icon` slot takes an optional leading icon.

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | `#` | Link destination |
| `heading` | `string` | — | Link title |
| `target` | `string` | — | Link target. `_blank` opens a new tab, shows an external-link icon, and adds `rel="noreferrer"` |
| `rel` | `string` | — | Link relationship; overrides the `_blank` default |
| `new-tab-label` | `string` | `(opens in a new tab)` | Screen-reader text added when `target="_blank"` |
