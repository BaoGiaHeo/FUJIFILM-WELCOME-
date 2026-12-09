# FUJIFILM X100VI — The Art of Seeing

A responsive, cinematic, Fujifilm X100VI-inspired photography experience built with plain HTML, CSS and JavaScript for GitHub Pages.

**Developer credit:** Baoaka06

> This is an independent fan-made interface and camera experience. It is not affiliated with, endorsed by, or an official Fujifilm product or service. Camera behavior and film looks are browser-based simulations, not a replacement for the physical X100VI.

## Features

- Mandatory lens-opening intro with an aperture animation and no skip control.
- Cinematic hero, camera illustration, parallax motion and rotating slogan lines.
- Vietnamese default language with an English toggle.
- Dark theme by default, optional light theme; preferences are saved locally.
- Camera Studio using the phone's rear camera where supported.
- 17 film-inspired looks, viewfinder styling (EVF / OVF), AF-S / AF-C / MF interaction, exposure controls, flash/torch attempt, film grain and grid overlay.
- Capture and download a JPEG with the selected look; upload an existing photo when live camera access is unavailable.
- Session gallery for captured frames.
- Original synthesized ambient tone (no bundled music track).
- Installable web app manifest and lightweight service worker.
- Responsive layouts for Android, iOS and desktop.

## Deploy with GitHub Pages

1. Open **Settings → Pages** in the repository.
2. Set the source to **GitHub Actions** if it is not already selected.
3. Push to the `main` branch. The workflow in `.github/workflows/pages.yml` deploys the site.
4. When the workflow succeeds, the Pages URL appears in **Settings → Pages**.

## Camera permissions

Live camera access requires HTTPS (GitHub Pages provides HTTPS) or localhost. Open the site in a modern browser and tap **Bật camera / Start camera**, then grant permission. If the browser blocks camera access, upload an image instead.

The camera stream is processed locally in the browser. No photos or camera frames are uploaded to a server by this project. Captures are downloaded to the device; thumbnails remain only in the current page session.

## Technical notes

- The 17 film simulations are approximate CSS/Canvas color treatments inspired by film aesthetics. They are not Fujifilm's proprietary image-processing pipeline.
- OVF / EVF and AF-S / AF-C / MF are interface simulations. Browser camera APIs do not provide the same optical viewfinder, autofocus motor or manual-focus control as a physical camera.
- Hardware torch is attempted only when the browser exposes the `torch` capability; a screen flash effect is used as a visual fallback.
- Motion parallax uses device orientation when available and pointer movement on desktop. Browser/device permission requirements may vary.
- Ambient audio is synthesized with the Web Audio API after the user enables sound. It does not autoplay.

## Local preview

Run any static web server from the project folder, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Profile Manager

The **Manage Profile** control edits phone, Zalo, LEICA and optional social URLs in the current browser using local storage. Use **Export JSON** to download a profile configuration snapshot. Browser-local edits do not change the public site for other visitors; edit the matching contact links in `index.html` and commit the changes to publish them. The initial public defaults are stored directly in the HTML source.


## Profile links and avatar

The public profile links are Phone, Zalo, LEICA and TikTok. Facebook and Instagram fields have been removed from the Profile Manager. The supplied profile avatar is stored at `assets/profile-avatar.jpg`.


## Visual refresh

The latest interface pass uses a restrained editorial layout, improved mobile spacing, an image-led X100VI hero, calmer section styling, more legible Camera Studio controls and reduced decorative noise. The original feature set and contact links remain in place.
