# Screenshot Mockup Studio

![ Screenshot Mockup Studio — Dr Alfie Gordon](assets/promo/cover.jpg)

**Your screens. A better stage.**

Turn product screenshots into polished PNG mockups with layouts, backgrounds, device frames and a few thoughtful finishing touches. Download it, open it in a browser and make it yours.


> **Hey, Alfie here.** I built this studio to make polished product mockups without opening a design tool. Start with the examples, find a look you love, then drop in your own screens. You'll leave with a ready-to-use PNG.
>
> [Connect with me on LinkedIn](https://www.linkedin.com/in/alfiegordon/).

## Start in a minute

1. Select **Code → Download ZIP**, then unzip the repository.
2. Open **`index.html`** in a current browser. No install, account or build step is needed to view the supplied app.
3. Explore the fictional examples, or select **Add screens**. Your first successful upload replaces the examples.
4. Choose the layout, canvas size and finish. Select **Download PNG**.

The **Getting started** button explains the workflow inside the app. Uploaded images are processed locally in memory. The tool does not send them to a server or save them after you close or reload the page.

## What you can make

![Screenshot Mockup Studio with its original fictional examples](examples/studio.png)

| Feature | What it does |
|---|---|
| Single, row, stagger and fan | Feature one screen or arrange up to six |
| Five canvas sizes | 16:9, 1:1, 4:5, 9:16 and 3:2 |
| Six colour presets | Linen, dusk, terracotta, forest, graphite and lavender |
| Your colours | Build a background using two custom colours |
| Transparent background | Keep the chosen canvas size with an alpha background |
| Tight transparent crop | Crop around the screens and frames, omitting the background and shadow |
| Device finish | Adjustable frame, corner radius, camera cutout and shadow |
| Screen glow | Optional colour, strength, size and position controls |
| Reorder controls | Move a screenshot left or right; remove individual screens |
| PNG export | 1×, 2× or 3× output with pixel dimensions shown before export |

The device frames are generic illustrations, not exact hardware models. Uploaded images keep their aspect ratio. Rounded corners and the optional camera cutout can cover content near the edges; turn them off for an unobstructed screenshot. Single layout uses the first screenshot. Reorder the tray to choose another.

The included **fieldnotes** screens are original fictional UI examples drawn in Canvas. No external brand assets, product screenshots, remote fonts or image libraries are bundled.

## A practical example

You have three mobile screenshots for a product announcement. Choose a row for clear comparison, or a fan for a more expressive hero graphic. Match the background to the campaign using **Your colours**, add a modest frame and export a 16:9 PNG for a presentation. Switch to 4:5 for a portrait composition, check readability and export again.

For a website or slide with an existing background, use **Tight transparent crop**. It exports just the composition with transparent edges, so you can place it in another design.

A 2× or 3× export increases output dimensions. It does not recover detail from a low-resolution screenshot. Use a good source image and inspect the final output at the size it will be used.

## Use it with your AI assistant

This repository also contains a reusable skill. In Codex, ask the skill installer:

> Install the skill from `https://github.com/dralfiegordon/screenshot-mockup-studio`.

Then say:

> Use $screenshot-mockup-studio. Help me choose a layout and finish for my product screenshots. These are for a product announcement and a presentation.

On first use, the skill gives you a short welcome, explains the output and asks whether you'd like recommendations or already know the look you want. It can guide the controls or help customise your own private copy. Installing the skill does not automatically open the app or generate images.

For an assistant without skill installation, provide `SKILL.md` and `references/` as context alongside the app files. [Read the onboarding flow →](references/onboarding.md)

## Inputs and privacy

- Accepts PNG, JPEG and WebP, up to six images, 15 MB and 24 megapixels per image. Unsupported or unreadable files show an error; valid files in the same batch can still be added.
- No API keys, credentials, analytics or account connections are required. The shipped page blocks outbound data requests through its content policy.
- The optional LinkedIn link opens that external site normally. Browser extensions and any hosting provider are outside this app's control.
- Files and settings are held for the current page session only. Download your result before reloading. **Examples** replaces the current tray; **Reset settings** keeps your screenshots and resets the controls.
- Use permitted images and review screenshots for private information before sharing an export. Keep real customer material out of a public fork.

## Customise your own studio

The app is HTML, CSS and plain JavaScript. Edit `src/`, then rebuild the self-contained file:

```sh
python3 scripts/build.py
```

Python 3.9+ is sufficient; the build uses no third-party dependencies. You can also serve the folder locally with `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`.

- `src/shell.html`: interface, copy, onboarding and content policy.
- `src/styles.css`: visual theme and responsive layout.
- `src/renderer.js`: layout maths, backgrounds, frames and PNG composition.
- `src/app.js`: local image handling, controls, fictional examples and export.

[Read the customisation guide →](references/customising.md)

## Checks and limitations

Run `node --test tests/layout.test.cjs`, `node --check src/app.js`, `node --check src/renderer.js` and `python3 -m unittest discover -s tests`.

The suite checks layouts with mixed portrait/landscape images, rotated crop bounds and a reproducible standalone build. [See browser and export validation →](TESTING.md)

This is a flat screenshot compositor, not a 3D renderer, perspective-warp editor or batch automation service. Browser memory and download permissions can limit large exports; try a lower multiplier if needed. Direct local-file launch has not been tested by the automated browser used for validation, which only permits HTTP(S); the app is bundled without runtime asset dependencies.

## Licence

[MIT](LICENSE). Use and customise the code commercially or personally while retaining the licence notice. Images you add retain their own rights and permissions.
