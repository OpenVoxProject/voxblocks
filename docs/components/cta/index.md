---
title: "Call to Action"
---

# Call to Action

`<vox-cta>` is an emphasized link with a trailing arrow.

<div style="margin: 1rem 0;">
  <vox-cta href="https://voxpupuli.org/openvox/">Explore the module catalog</vox-cta>
</div>

<vox-code-block language="html">
&lt;vox-cta href="/modules"&gt;Explore the module catalog&lt;/vox-cta&gt;
</vox-code-block>

## API

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | `#` | Link destination |
| `target` | `string` | — | Link target (adds `rel="noreferrer"` for `_blank`) |
| `rel` | `string` | — | Link relationship; overrides the `_blank` default |
