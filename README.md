# Trail & Hearth
### Version 1.0.0 · The Journey Begins

**Every trail leads to a story. Every journey leads home.**

Trail & Hearth is an original, browser-based cozy hiking and mountain-life simulation. Step into a stylized, explorable 3D woodland, create your own Wanderer, follow five connected trails, photograph the landscape, meet friendly hikers and return to a cabin and garden of your own.

Created by **Adrian Symon**. Creatively inspired by **Altitudian** and the quiet rewards of real hiking, exploration and outdoor photography. Its fictional landscape is inspired by Taiwan's Baguashan woodland and alpine scenery; it is not a real-world navigation or mountaineering guide.

## Features

- Third-person, real-time 3D exploration with an orbiting and zoomable camera.
- Male and female Wanderers, rotatable customization preview, starter outfits, hair, skin, clothing, visible hiking gear and additional discoveries through exploration.
- Five connected trails: **Golden Ridge, Cedar Hollow, Fernbrook Falls, Cloudline Pass and Silvercrest Summit**.
- Fully navigable cabin interior, rearrangeable furniture, garden beds, crafting, cooking, camping and a mountain refuge.
- Four distinct woodland friends, conversations, companionship and cabin visits.
- Optional first-journey field guide, selectable illustrated map landmarks, destination pins and trail patches.
- Photo album with Wide, Natural and Close lenses, full-view / 3:2 / square / 4:5 framing, captions, favorites and JPEG download.
- Trail passport, summit notebook, nature almanac and journal.
- Four seasons, day phases, gentle weather, ambient wildlife and optional original synthesized music.
- Adaptive graphics, independent audio controls, camera sensitivity, reduced motion, quiet interface and optional tap-to-walk.
- Local saves, JSON backup import and export, and a local recovery copy for smaller adventures when storage permits.

There are **no accounts, advertisements, real-world time requirements, streaks, deadlines, health bars or punishing stamina mechanics**. The world advances with gameplay and voluntary rest. Collectibles and first-journey invitations are entirely optional.

## Play and host

### Single-file edition (recommended)
Place the standalone `index.html` at the root of a dedicated GitHub repository, for example `trail-and-hearth`. The game contains its own geometry, shaders, artwork, fonts, styles, scripts and synthesized audio. It does not require a content server, framework, external assets or sign-in.

For GitHub Pages:
1. Create or open the game's dedicated repository.
2. Commit the supplied `index.html` and this README.
3. In repository **Settings → Pages**, choose the branch and root folder where the HTML is stored. Use the published HTTPS URL to play.

A saved local HTML file is self-contained and works without a network connection in a browser that supports running local HTML and WebGL. On iOS and iPadOS, Files/Quick Look may preview HTML instead of launching the complete game, so the GitHub Pages URL is the recommended entry point. A browser's file-based local storage behavior is not guaranteed.

### Optional offline hosting edition
The separate offline deployment ZIP includes the same game with a web app manifest, icons and a scope-specific service worker. Extract all of its files into the repository root, replacing the standalone `index.html` with the package's edition.

Open the HTTPS site once while connected and allow its assets to cache. If needed, select Settings → Enable offline hosting. Supported browsers can subsequently reopen the cached game offline, and may offer an install / Add to Home Screen option. This depends on browser support and retained site storage. The service worker only handles the game's own files and does not upload saves.

### Browser requirements
A modern browser with JavaScript, WebGL and local storage. Sound uses Web Audio and begins after an explicit interaction when enabled. Automatic graphics balances pixel resolution and shadows; select Low if a device struggles. Landscape is recommended on phones, while portrait is also supported.

## Controls

| Action | Desktop | Touch |
|---|---|---|
| Walk | WASD / arrow keys | Virtual joystick or tap clear ground |
| Gentle jog | Shift or jog button | Jog button |
| Orbit camera | Drag | Drag landscape |
| Zoom | Scroll or + / - | Pinch or zoom controls |
| Interact | E / Space or interact button | Select a nearby marker or interact button |
| Photography | C | Camera button |
| Capture | Space / E while in photo mode | Shutter button |
| Trail map | M | Map button |
| Woodland friends | N | Community button |
| Quiet interface | H | Settings |
| Settings / exit camera | Esc | Floating controls |

The first-journey guide is optional and can be reopened from Settings or the Memory Shelf.

## Safeguard your adventure

Progress is stored locally on the **same browser and site origin**, not in an account. When updating from Versions 0.1–0.9, use the same hosted URL for compatible save migration. Before replacing the HTML, changing browser/device or clearing browsing data, open Settings → Export backup and save the JSON file somewhere safe. Use Restore backup to migrate to another device or origin. If replacing a smaller adventure, the game attempts to keep a previous local recovery copy; this is not a substitute for an exported backup.

Photographs have a local storage budget. Export a backup before removing photographs or replacing your adventure.

## Project identity and credits

- Creator and portfolio brand: **Adrian Symon**
- Creative inspiration: **Altitudian**
- Original game title: **Trail & Hearth**
- Heading typography: Fraunces
- Interface typography: Nunito Sans where installed, with embedded Nunito as offline fallback
- Handwriting typography: Caveat
- Embedded font licenses: SIL Open Font License 1.1, included in the HTML
- All game geometry, procedural materials, narrative text, illustrated assets, patch designs and synthesized soundscape are original to the project.

No affiliation with other cozy-life simulation games is implied. Trail & Hearth uses original artwork, game mechanics and fictional places.

## Release status

Version 1.0.0 is the first feature-complete release package. Automated migration, gameplay, route, camera, save and shader tests are included in development verification. Real-device playtesting on Safari, Chrome and tablet hardware is still recommended before a public announcement.

See the accompanying release notes for changes and known limitations.
