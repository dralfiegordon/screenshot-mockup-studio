# Make the studio your own

The app ships as a single `index.html` file plus editable source. It has no backend, package install or runtime network dependencies.

## Change the appearance

Edit the CSS variables and component styles in `src/styles.css`. Keep the layout readable at 390 px and desktop widths. The tool's header, welcome, metadata and controls live in `src/shell.html`. The original fictional screen examples are drawn by `exampleScreen()` in `src/app.js`; replace them with neutral artwork or permitted samples when adapting the repo.

Do not place confidential screenshots into a public fork. Loading files through the app does not write them into the repository.

## Change compositions and backgrounds

`src/renderer.js` contains the presets, dimensions, defaults, layout maths and Canvas renderer. `layout()` measures every rotated frame and fits the whole composition inside its padding; it supports mixed image aspect ratios. Tight crop uses the measured device bounds, adds a two-pixel antialiasing margin and omits shadows.

Frame corners and camera cutouts can obscure screenshot edges. Disable those controls when exact screenshot visibility matters. The renderer preserves image proportions; it does not add genuine perspective or simulate a particular manufacturer's hardware.

The browser preview is resolution-capped for responsiveness. Export renders independently at the selected output multiplier. It does not enlarge the lower-resolution preview.

## Rebuild and check

```sh
python3 scripts/build.py
node --test tests/layout.test.cjs
node --check src/renderer.js
node --check src/app.js
python3 -m unittest discover -s tests
```

`python3 scripts/build.py --out output/studio.html` selects another output path. The builder combines HTML, CSS and scripts; it does not automatically embed new external asset files. Edit source rather than the generated HTML if you intend to rebuild later.

Test file loading, invalid-image errors, reordering, all four layouts, mixed aspect ratios, frame/glow changes, reset, clear, transparent and cropped exports, actual download dimensions and mobile overflow. Large files may exceed a browser's available memory; reduce the inputs or export multiplier rather than promising unlimited resolution.

## Keep the local behaviour

Inputs are PNG, JPEG and WebP only. SVG, remote image URLs and arbitrary HTML are not accepted. Object URLs are revoked when screens are removed or replaced. Errors are displayed as text, never interpreted as markup. The content policy blocks connections and permits only local data/blob images.

Do not add external fonts, image URLs or analytics without an explicit product decision and clear disclosure. Never put account secrets, private contact data, deployment IDs or cookies into the source. `.gitignore` is only a convenience: review actual published files and commit metadata.

The tool does not persist files or settings after a reload. **Examples** replaces the tray. **Clear** removes images from the session. **Reset settings** keeps the screenshots and restores the default ratio, layout and export scale. The optional LinkedIn link opens an external website normally.
