---
title: "Grid"
---

# Grid

`<vox-grid>` is a responsive CSS-grid container. Columns auto-fit to the `min` width by default; `cols` fixes the count, and `cols` with `min` caps the count while still stacking on narrow screens.

<div style="margin: 1rem 0;">
  <vox-grid min="180px">
    <vox-card heading="Auto-fit A">Resizes with the viewport.</vox-card>
    <vox-card heading="Auto-fit B">Resizes with the viewport.</vox-card>
    <vox-card heading="Auto-fit C">Resizes with the viewport.</vox-card>
  </vox-grid>
</div>

<vox-code-block language="html">
&lt;vox-grid min="240px" gap="lg"&gt;
  &lt;vox-card heading="…"&gt;…&lt;/vox-card&gt;
  &lt;vox-card heading="…"&gt;…&lt;/vox-card&gt;
&lt;/vox-grid&gt;

&lt;vox-grid cols="2"&gt;…&lt;/vox-grid&gt;
</vox-code-block>

## Capped columns

Set `cols` and `min` together to use `cols` as a maximum. The grid shows up to `cols` columns and drops to fewer once a column would be narrower than `min`, so a three-up layout on a desktop becomes a single stack on a phone. Resize the window to see it wrap.

<div style="margin: 1rem 0;">
  <vox-grid cols="3" min="240px">
    <vox-card heading="Capped A">Up to three across, never narrower than 240px.</vox-card>
    <vox-card heading="Capped B">Up to three across, never narrower than 240px.</vox-card>
    <vox-card heading="Capped C">Up to three across, never narrower than 240px.</vox-card>
  </vox-grid>
</div>

<vox-code-block language="html">
&lt;vox-grid cols="3" min="240px"&gt;…&lt;/vox-grid&gt;
</vox-code-block>

With `cols` alone, the grid keeps exactly that many columns at every width. Use that for content that must stay in a row, such as a color ramp.

## API

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `cols` | `number` | `0` (auto-fit) | Column count. Fixed on its own; the maximum when `min` is also set |
| `min` | `string` | `240px` | Minimum column width. With `cols`, it applies only when set |
| `gap` | `sm` \| `md` \| `lg` | `md` | Gutter size |
