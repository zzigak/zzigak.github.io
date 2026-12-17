# Homepage

Default: **Square · muted text**, hats portrait, light theme.
Appearance controls are local-preview-only and are absent from the live page.
On localhost, the other saved publication styles remain selectable in Appearance:
Square · dark text, Wide · dark text, Wide · muted text, and Original.
Advanced customization retains all six reference presets and independent controls.
Local preview preferences are stored per browser. The live site ignores those
preferences and renders the chosen Square muted configuration.

## Local preview

    python3 -m http.server 8767 --bind 127.0.0.1

Open http://127.0.0.1:8767/ . No build step or runtime CDN is required.
The repository is published through its main branch on GitHub Pages.

## Publication styling

The default combines Hybrid layout, 100px square images (72px on phones), current
font/sizes/spacing, bracketed resource links, italic venue, and muted metadata.
Typography, image shape/size, links, underline, colors, borders, spacing, metadata
layout, and name emphasis can all be changed independently under Advanced.

The highlighted paper retains its #fcf9e1 fill, #e3d7ba border, padding, and shadow
in both themes. Light is white; dark is black. The publication venue labels are
ICLR 2027 for 4DCodeBench and MPMWorlds, and ACM SIGGRAPH 2025 for Pocket Time-Lapse.

PUBLICATION-STYLES.md contains reference measurements and the control semantics.
`DEFAULT_APPEARANCE.publicationPreset` in js/appearance.js selects the author
default; visitor preferences are validated and retained across reloads.

## Figures

Librarian has square and wide exports from the Desktop poster's blue/orange
library diagram. MPMWorlds has short square and wide loops made from its own
ground-truth clips, with JPEG posters for reduced motion. 4DCodeBench retains the
square pasta comparison and uses the project's bunny artwork in wide layouts.
The media selector switches sources with shape and leaves playback intact when
only typography or color changes. Previews pause when hidden or offscreen.
Source provenance is in image/publications/sources.json.

Rebuild poster and MPM previews:

    uv run --no-project --with pymupdf python scripts/build-poster-previews.py
    python3 scripts/build-mpm-previews.py

The video build requires ffmpeg. After rebuilding, refresh the content-hash query
strings in js/publication-media.js and then its script hash in index.html.

## Portrait cloth

The top-down portrait cloth starts in its square profile position. Its viewport
canvas allows folds to extend beyond that square while empty areas remain click
through. Reset lays it flat; arrow keys move a corner; Space/Escape releases it.
The local NeDO WebGPU runtime is preferred, with independent XPBD fallback.
No WebGL leaves the static portrait visible. Peef, its keyboard reveal, and
AI SLOP remain disabled by data-peef-enabled="false"; no second solver is created.
CLOTH-NOTES.md documents materials, solver limitations, and vendored provenance.

## Checks

    node tests/cloth-contact.cjs
    node tests/cloth-model.cjs
    node tests/cloth-softness.cjs

Browser checks require local Chrome and playwright-core. Set CHROME_PATH when
Chrome is installed elsewhere, and CLOTH_URL for a different local server:

    CLOTH_PLAYWRIGHT_MODULE=/path/to/playwright-core node tests/publication-options.cjs
    CLOTH_PLAYWRIGHT_MODULE=/path/to/playwright-core node tests/cloth-webgpu.cjs

For solver diagnostics, use ?cloth-debug and window.clothDebug. Add
&cloth-backend=cpu to force the CPU solver. GPU test stepping uses stepAsync(n).

The local-only UI lives in dev/appearance-panel.html. js/local-preview.js loads it
and the editor script only on localhost, 127.0.0.1 or [::1]. The published index
contains no Appearance panel and never loads the customizer on the live hostname.
Square dark and the other variants remain saved in js/appearance.js. To change
the published design, update the static root attributes and portrait in index.html
alongside DEFAULT_APPEARANCE; do not put the editor panel back on the live page.
