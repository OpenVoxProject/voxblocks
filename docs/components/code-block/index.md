---
title: "Code Block"
---

# Code Block

`<vox-code-block>` is a syntax-highlighted code block with a copy button. Highlighting is built in — no Prism, highlight.js, or Shiki to set up.

It recognizes `bash`/`sh`/`shell`/`zsh`, `powershell`/`pwsh`/`ps1`, `yaml`/`yml`, `json`, `javascript`/`js`, `typescript`/`ts`, `css`, `html`/`xml`, `ruby`/`rb`, and `puppet`/`pp`. Any other (or omitted) `language` renders as plain, unhighlighted text.

<div style="margin: 1rem 0;">
  <vox-code-block language="puppet" filename="profile/base.pp">
    class profile::base (
      String $version = '1.0',
    ) {
      package { 'openssl':
        ensure => installed,
      }

      file { '/etc/motd':
        ensure  => file,
        content => "Managed by Puppet ${version}",
      }
    }
  </vox-code-block>
</div>

<vox-code-block language="html">
&lt;vox-code-block language="puppet" filename="profile/base.pp"&gt;
  class profile::base (
    String $version = '1.0',
  ) {
    package { 'openssl':
      ensure =&gt; installed,
    }
  }
&lt;/vox-code-block&gt;
</vox-code-block>

The code is the element's default slot content, taken as plain text — escape `<` and `&` the way you would inside any `<code>` block. A shared leading indent (from formatting the HTML source itself) is stripped automatically, so the snippet renders flush left regardless of how it's indented in your markup.

## PowerShell

Windows instructions get the same treatment as shell ones: cmdlets, `-Parameters`, operators like `-eq`, `$variables` (including `$env:` scopes), `[Type]` literals, here-strings, and `<# block comments #>`. Keywords and operators match case-insensitively, as PowerShell does.

<div style="margin: 1rem 0;">
  <vox-code-block language="powershell" filename="install.ps1">
    # Download and install the OpenVox agent
    $msi = "$env:TEMP\openvox-agent.msi"
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -Uri 'https://downloads.voxpupuli.org/windows/openvox8/openvox-agent-x64.msi' -OutFile $msi
    Start-Process msiexec.exe -ArgumentList "/qn /i `"$msi`"" -Wait

    if ((Get-Service openvox).Status -ne 'Running') {
      Start-Service openvox
    }
  </vox-code-block>
</div>

<vox-code-block language="html">
&lt;vox-code-block language="powershell" filename="install.ps1"&gt;
  Invoke-WebRequest -Uri 'https://downloads.voxpupuli.org/...' -OutFile $msi
  Start-Process msiexec.exe -ArgumentList "/qn /i `"$msi`"" -Wait
&lt;/vox-code-block&gt;
</vox-code-block>

## Line numbers

Add `line-numbers` for a numbered gutter — useful when prose elsewhere on the page refers to "line 3."

<div style="margin: 1rem 0;">
  <vox-code-block language="ruby" filename="lib/facter/os_release.rb" line-numbers>
    Facter.add(:os_release) do
      setcode do
        if File.exist?('/etc/os-release')
          File.read('/etc/os-release')
        end
      end
    end
  </vox-code-block>
</div>

<vox-code-block language="html">
&lt;vox-code-block language="ruby" line-numbers&gt;
  Facter.add(:os_release) do
    setcode { File.read('/etc/os-release') }
  end
&lt;/vox-code-block&gt;
</vox-code-block>

## Without a copy button

<div style="margin: 1rem 0;">
  <vox-code-block language="bash" no-copy>
    echo "read-only example output"
  </vox-code-block>
</div>

<vox-code-block language="html">
&lt;vox-code-block language="bash" no-copy&gt;
  echo "read-only example output"
&lt;/vox-code-block&gt;
</vox-code-block>

## Without a header or border

Add `no-header` to drop the whole header bar — filename, language label, and copy button — and `no-border` to drop the outer edge too, for dense contexts like a table cell, where a full header and border per row would take up more space than the code itself.

<div style="max-width: 24rem; margin: 1rem 0;">
  <vox-code-block language="json" no-header no-border>
    {
      "version": "1.14.1"
    }
  </vox-code-block>
</div>

<vox-code-block language="html">
&lt;vox-code-block language="json" no-header no-border&gt;
  { "version": "1.14.1" }
&lt;/vox-code-block&gt;
</vox-code-block>

<div style="margin: 1rem 0;">
  <table class="vox-table">
    <thead>
      <tr><th scope="col">Fact</th><th scope="col">Value</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">clientversion</th>
        <td>8.28.1</td>
      </tr>
      <tr>
        <th scope="row">augeas</th>
        <td>
          <vox-code-block language="json" no-header no-border>
            { "version": "1.14.1" }
          </vox-code-block>
        </td>
      </tr>
    </tbody>
  </table>
</div>

## Adding a language

A site that needs a language the library doesn't ship can register one at runtime with `registerLanguage()`. It applies to every `<vox-code-block>` on the page, including ones already rendered. It also replaces a built-in language, but only under the id and aliases the new definition lists: registering `bash` leaves `sh`, `shell` and `zsh` on the built-in grammar.

<vox-code-block language="javascript">
import { registerLanguage } from '@openvoxproject/voxblocks';

registerLanguage({
  id: 'ini',
  label: 'INI',          // shown in the header
  aliases: ['cfg'],      // other language="" values that resolve here
  rules: [
    { re: /[;#].*/y, type: 'comment' },
    { re: /\[[^\]\n]*\]/y, type: 'tag' },
    { re: /[\w.-]+(?=\s*=)/y, type: 'property' },
  ],
});
</vox-code-block>

Rules are tried in order at each position and the first match wins, so put specific rules before general ones. Every regex needs the sticky `y` flag. Text no rule matches stays plain. `type` is one of `comment`, `keyword`, `string`, `number`, `function`, `property`, `tag` or `plain`, or a function `(text, code, end) => type` when the type depends on context. The library exports two such helpers:

- `identifierRule(re, keywords)` marks words in the `keywords` set as `keyword`, words followed by `(` as `function`, and leaves the rest plain. Pass `{ caseInsensitive: true }` as a third argument for languages like PowerShell or SQL.
- `quotedPropertyRule(re)` marks a quoted string as `property` when a `:` follows it, as with a JSON or YAML key, and as `string` otherwise.

To contribute a language to the library itself, add a file under `src/components/code-block/languages/` and list it in that folder's `index.ts`. That one definition supplies the grammar, the header label and the `CodeBlockLanguage` type entries.

## Right-to-left pages

The listing always renders left-to-right, even under `dir="rtl"`, because source code reads left-to-right regardless of the surrounding language. Letting the bidi algorithm reorder leading indentation, operators and bracket pairs would make the code unreadable and, worse, misleading.

That exemption covers the code and its line-number gutter, which stays on the left with the code it numbers. The header around it — filename, language label and copy button — mirrors with the page as normal. Nothing to configure; see [Internationalization](/guide/internationalization/).

## API

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `language` | `string` | `''` | One of the recognized language ids above (or one added with `registerLanguage()`), or any other string to label the block without highlighting it |
| `filename` | `string` | `''` | Shown at the start of the header, e.g. `profile/base.pp` |
| `line-numbers` | `boolean` | `false` | Adds a numbered gutter |
| `no-copy` | `boolean` | `false` | Hides the copy-to-clipboard button |
| `no-header` | `boolean` | `false` | Hides the whole header bar, including the copy button |
| `no-border` | `boolean` | `false` | Drops the outer border (the background surface stays) |
| `copy-label` | `string` | `Copy code` | Accessible name for the copy button |
| `copied-label` | `string` | `Copied` | Accessible name for the copy button after copying |
| `copied-message` | `string` | `Copied to clipboard` | Announced in the live region after copying |

The copy button copies the raw, un-highlighted code via the Clipboard API (falling back to `execCommand` where unavailable) and announces success to screen readers through a live region. The block itself is keyboard-scrollable (`tabindex="0"`) when its content overflows horizontally.
