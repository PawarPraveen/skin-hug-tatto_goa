# Skin Hug Tattoo Studio Website

Static website for Skin Hug Tattoo Studio in Benaulim Beach, Goa.

## Project overview

The site is a single-page website built with HTML, CSS, and vanilla JavaScript. It includes a hero, selected work, general gallery, services, home appointments, booking steps, FAQ, visit/map information, contact options, and a full-screen gallery viewer.

The current page content and behavior are maintained directly in:

- `index.html`
- `styles.css`
- `script.js`

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Python standard-library `http.server` for local preview
- Netlify static publishing configuration

No npm/package.json dependencies, frontend framework, build tool, or automated test framework are present.

## Prerequisites

- Windows is required for the existing `start.bat` run command.
- Python must be available as `py` or `python`.
- A current web browser is needed for preview and manual checks.

No package installation is required for the current project.

## Run locally

From the project root:

```bat
cd /d D:\skin_hub_tattoo_webapplication
start.bat
```

`start.bat` opens `http://localhost:8000` and starts:

```bat
py -m http.server 8000
```

If `py` is unavailable, the batch file uses:

```bat
python -m http.server 8000
```

The server serves the project root, so the local URL is:

```text
http://localhost:8000/
```

Stop the server with `Ctrl+C` in the server terminal.

## Deployment

`netlify.toml` contains:

```toml
[build]
  publish = "."
```

This tells Netlify to publish the project root as a static site. No Netlify build command or framework build step is configured.

The actual Netlify account/site connection, production URL, branch, and release process are not stored in the project and are unverified.

## Documentation

- Detailed project handover: [docs/project-handover.md](docs/project-handover.md)

## Existing checks

No automated lint, test, build, type-check, or dependency-check scripts are present. Use manual browser checks for:

- Desktop and mobile layouts
- Menu open/close behavior
- Internal anchor links
- Gallery fullscreen viewer and previous/next controls
- FAQ expand/collapse
- Contact links
- Responsive overflow
- Reduced-motion behavior

External WhatsApp, phone, email, Instagram, Facebook, and Google Maps destinations should be checked manually because the project does not contain automated external-link tests.

