# Validation notes

Checked on 27 November 2026.

## Automated checks

- 62 Node tests passed: all five ratios and four layouts with single, multiple and mixed portrait/landscape proportions; extreme padding, spacing and frame settings; rotated crop containment; and empty-input handling.
- Two Python tests passed: reproducible generated HTML and standalone structure with unique identifiers and no external asset dependencies.
- Both JavaScript source files passed syntax checks.
- Skill frontmatter and agent YAML parsed successfully.

GitHub Actions repeats the layout, bundle and syntax checks on pushes and pull requests.

## Browser and real export checks

The unchanged generated bundle was served from a local HTTP server and checked in the Codex in-app browser at desktop and 390 px phone widths.

- Inspected the fictional examples and default fan composition.
- Downloaded a real **3840 × 2160 PNG** at 2×, read its PNG dimensions and visually inspected the exported image.
- Downloaded a **990 × 826 transparent cutout** at 1×. Confirmed RGBA encoding and zero alpha in its top-left pixel, outside the device bounds.
- Loaded two valid local images and one corrupt PNG together: both valid images were added, the example screens were replaced and the corrupt file produced an error.
- Added seven files and confirmed the tray stopped at six with an explicit limit message.
- Verified screen reordering, Single using the first image, Row, Stagger, Fan, custom background colours, a square canvas, a story canvas, frame disabling, camera cutout and glow controls.
- Verified reset restores the default ratio, layout and export scale while retaining images; clear disables export; examples restore a working preview.
- Checked the welcome dialog, its close control and mobile layout. The page had no horizontal overflow at 390 px.
- No JavaScript console errors were reported during these checks.

## Limits

This is not an exhaustive browser, accessibility or performance certification. Direct local-file opening was not tested by the automated browser, which only permits HTTP(S). The app is self-contained, with no runtime external assets; a local-server fallback is documented in the README.

The 15 MB and 24-megapixel guards were reviewed in the source; oversized file loading was not stress-tested. Image decoding itself may consume memory before the pixel-count guard runs. 3× output, every colour preset and every intermediate slider value were not exhaustively downloaded. Browser download permissions and available memory can affect large exports.
