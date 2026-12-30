# Skin Hug Tattoo Studio Project Handover

## 1. Project summary

This project is a static, single-page website for Skin Hug Tattoo Studio. The page is authored in `index.html`, styled in `styles.css`, and enhanced with `script.js`.

The current page contains:

- Hero/home section
- Special Section gallery
- General Gallery with fullscreen viewer
- Services
- Home Appointments
- How to Book
- Before You Book FAQ
- Visit Us/location/map link
- Contact options
- Footer

The project does not use a frontend framework, package manager, build pipeline, or server-side application.

## 2. Confirmed technology and prerequisites

### Confirmed technology

- HTML5
- CSS3
- Vanilla JavaScript
- Python standard-library `http.server`
- Netlify static publish configuration

### Prerequisites

- Windows for the existing `start.bat`
- Python available as `py` or `python`
- A browser for preview and manual checks

No npm, pip, or other dependency installation is required by the current project.

## 3. Project structure

```text
skin_hub_tattoo_webapplication/
├── index.html
├── styles.css
├── script.js
├── start.bat
├── netlify.toml
├── README.md
├── docs/
│   └── project-handover.md
├── assets/
│   └── optimized/
├── image_folder/
│   ├── website_logo/
│   ├── special_section/
│   ├── woner_image/
│   └── original/source images
├── important_links_and_information/
└── (other existing folders/files)
```

### Important files

- `index.html`
  - Main and only HTML document.
  - Contains page content, section order, SEO metadata, JSON-LD LocalBusiness data, links, image paths, and gallery viewer markup.
- `styles.css`
  - All visual styling, responsive rules, animations, transitions, 3D transforms, and reduced-motion rules.
- `script.js`
  - Slide-menu behavior
  - IntersectionObserver reveal/motion behavior
  - Fullscreen gallery viewer behavior
  - Previous/next gallery controls
  - Keyboard Escape/arrow behavior
  - Contact touch feedback
- `start.bat`
  - Opens `http://localhost:8000`
  - Runs `py -m http.server 8000`
  - Falls back to `python -m http.server 8000`
- `netlify.toml`
  - Netlify build configuration
  - Publishes `"."`, the project root
- `README.md`
  - Concise project overview and run/deployment summary
- `docs/project-handover.md`
  - Detailed maintenance handover

### Important folders

- `assets/optimized/`
  - Current optimized WebP files referenced by `index.html`.
  - Contains hero owner image, gallery images, special-section images, and a WebP logo file.
- `image_folder/`
  - Original/source image material and reference files.
  - `website_logo/logo.jpeg` is the current original logo referenced by `index.html`.
  - `special_section/` contains source special-section JPEGs.
  - `woner_image/` contains a source owner image with a typo in the folder name.
- `important_links_and_information/`
  - Existing small reference files:
    - `google_map.py`
    - `insta_id.py`
    - `store_information`
  - These files are not referenced by `index.html`, `styles.css`, or `script.js`.
The current project root does not contain a Git repository. No Git history was detected from the project path.

## 4. How content is maintained

All visible page content is maintained directly in `index.html`. The page is one HTML document.

### Section order

The current section order is:

1. Hero/home
2. Special Section
3. General Gallery
4. Services
5. Home Appointments
6. How to Book
7. Before You Book
8. Visit Us
9. Contact
10. Footer

Do not change section order unless the client explicitly requests it.

### Content updates

Edit visible text in `index.html`:

- Hero wording: inside `#home`
- Selected work wording: inside `#special`
- Gallery titles/descriptions: inside `#gallery`
- Service names/descriptions/prices: inside `#services`
- Home appointment wording/CTA: inside `#home-appointments`
- Booking steps: inside `#book`
- FAQ questions/answers: inside `#faq`
- Location/opening hours/map link: inside `#visit`
- Contact details: inside `#contact`
- Footer: after `</main>`

When changing a visible heading or description, also check:

- Navigation labels in the slide menu
- Internal `href="#..."` links
- SEO metadata in `<head>`
- JSON-LD LocalBusiness data

### Prices

Current prices are authored in `#services`:

- Tattoos: `From ₹349 per sq. inch`
- Piercing: `From ₹500`
- Cover-up Tattoos: `From ₹399 per sq. inch`

These values are plain text in `index.html`. There is no shared price data file or CMS.

### Contact details and links

Current contact destinations are authored directly in `index.html`:

- WhatsApp: `https://wa.me/919164210620`
- Call: `tel:+919164210620`
- Email: `mailto:26vinodrathod@gmail.com`
- Instagram: `https://www.instagram.com/skin_hug_tattoo_goa?utm_source=qr&jplx=MTg4ZDNjNWpuODR2Zg==`
- Facebook: `https://www.facebook.com/share/1DwUYhnZou/`
- Google Maps: `https://maps.google.com/maps?q=15.257273%2C73.9194845&z=17&hl=en`

The same WhatsApp and call destinations also appear in the slide menu. Update all occurrences if a contact destination changes.

The contact section uses open rows, not boxed contact cards.

### Location and opening hours

Current visible location text is in `#visit`:

`Skin Hug Tattoo Studio, Main Parking, Benaulim Beach, near Johncy Restaurant and Bar, South Goa 403708`

Current visible opening hours:

`Opening hours: 9:30 AM–12:00 AM (midnight)`

The JSON-LD address in `<head>` also contains the location/address data. If the location changes, update both visible `#visit` content and JSON-LD.

## 5. Images and assets

### Current active image references

`index.html` references optimized WebP files from `assets/optimized/` for:

- Hero owner image
- Special Section images
- General Gallery images

The current original logo is referenced from:

`image_folder/website_logo/logo.jpeg`

The logo is used in the header and footer.

### Adding or replacing an image

1. Prepare the replacement file.
2. Place it in the appropriate existing folder.
3. Update the matching `src`, `data-full`, `alt`, `width`, and `height` attributes in `index.html`.
4. Verify the image loads in a browser.
5. For gallery images, verify fullscreen viewer behavior.
6. Preserve `loading="lazy"` for below-the-fold images unless there is a reason to change it.

The current gallery viewer uses `data-full` paths. The viewer opens the selected image and uses previous/next controls.

### Source/reference assets

`image_folder/` contains original/source material. It is not the same as `assets/optimized/`.

Do not remove `image_folder/` or source files without confirming that they are not needed for future image replacement or user/reference work.

## 6. Animations and motion

### Existing motion

The current page includes:

- Hero owner emergence animation
- Hero spotlight animation
- Section reveal on scroll
- Added fade/slide motion on selected existing elements
- Menu slide transition
- Menu scrim fade
- Gallery/special image hover zoom/filter
- Contact row float/3D tilt and touch feedback
- Fullscreen viewer controls
- FAQ summary plus/minus transition

### Added fade/slide motion

`script.js` adds `motion-ready` to the document and observes `.reveal,.motion-item` with IntersectionObserver.

`styles.css` defines:

- `.motion-ready .motion-item`
- `.motion-visible`
- `.motion-left`
- `.motion-right`
- stagger delays for service cards, booking steps, and FAQ rows

The motion is:

- 14px vertical slide on desktop
- 10px vertical slide on mobile
- 0.55s desktop transition
- 0.4s mobile transition
- 0.08s/0.16s/0.24s/0.32s stagger delays where configured

### Updating motion

Edit `styles.css`:

- Motion initial state: `.motion-ready .motion-item`
- Motion visible state: `.motion-visible`
- Left/right slide: `.motion-left`, `.motion-right`
- Stagger: selectors under `.service-grid`, `.booking-columns`, `.faq-list`
- Mobile motion: `@media (max-width:699px)`
- Reduced motion: `@media (prefers-reduced-motion:reduce)`

Edit `script.js`:

- Observer threshold: `{ threshold: .12 }`
- Observed selectors: `.reveal,.motion-item`
- Visible class assignment: `motion-visible` or `visible`

### Reduced motion

The CSS reduced-motion media query:

- Sets smooth scrolling to auto
- Sets animation durations to `.01ms`
- Sets iteration count to `1`
- Sets transition durations to `.01ms`
- Shows reveal/motion items immediately
- Disables contact-link animation

Do not remove reduced-motion handling.

## 7. Responsive behavior

The main responsive breakpoint is:

```css
@media (min-width:700px)
```

Mobile behavior is defined by the base CSS and:

```css
@media (max-width:699px)
```

The current responsive behavior includes:

- Mobile single-column layouts
- Desktop two-column hero
- Desktop gallery alternating layout
- Desktop 3-column service grid
- Desktop 4-column booking grid
- Desktop 2-column visit card
- Desktop Contact two-column layout
- Mobile 20px side margins
- Mobile body text set to 16px
- Mobile motion shorter and smaller
- `overflow-x:hidden` on body
- `object-fit:contain` for current gallery/special images

The current project was manually checked at 360px, 390px, 430px, and desktop widths during earlier work. Those checks are not stored as automated tests.

## 8. Local run and existing checks

### Run locally

From the project root:

```bat
cd /d D:\skin_hub_tattoo_webapplication
start.bat
```

The batch file:

1. Opens `http://localhost:8000`
2. Uses `py -m http.server 8000`
3. Falls back to `python -m http.server 8000`

Direct equivalent:

```bat
py -m http.server 8000
```

or:

```bat
python -m http.server 8000
```

The server must be run from the project root so relative paths resolve correctly.

### Stop the server

Press `Ctrl+C` in the server terminal.

### Existing automated checks

None are configured in the project.

No package manifest, lint script, test script, build script, or CI configuration was found.

### Manual check list

After changing content or styling:

1. Run `start.bat`.
2. Open `http://localhost:8000/`.
3. Confirm the page reaches `complete`/no persistent loading state.
4. Check desktop and mobile widths.
5. Check horizontal overflow.
6. Open/close the slide menu.
7. Check internal anchor links.
8. Open the gallery fullscreen viewer.
9. Check previous/next viewer controls.
10. Check FAQ open/close behavior.
11. Check Contact rows visually.
12. Check reduced-motion behavior.
13. Manually check external destinations.

External links are not automatically tested by the project.

## 9. Deployment

### Confirmed Netlify configuration

`netlify.toml`:

```toml
[build]
  publish = "."
```

This means Netlify is configured to publish the project root as static files.

There is no:

- Netlify build command
- npm build step
- frontend framework build
- serverless function
- redirect configuration
- headers configuration
- environment-variable configuration

### Unverified deployment details

The project does not store:

- Netlify account/site ID
- Production URL
- Connected Git provider
- Production branch
- Deploy preview settings
- Domain/DNS configuration
- Release approval process

These items must be confirmed in the Netlify dashboard or with the client.

## 10. Versioning and release process

### Confirmed status

- No Git repository was detected at the project path.
- No `CHANGELOG.md` or version file was found.
- No package.json version exists.
- No release script exists.
- Existing timestamped backup folders exist.

### Current versioning process

No formal versioning or changelog process is confirmed.

Earlier work used timestamped backup folders. The project backup `backup-20261230-220222` and old external `D:\skin_hub_tattoo_webapplication_backup_20261229_*` folders were removed after the active project was verified. This is a backup naming convention, not a formal semantic-version release process.

### Safe update/release approach

Until a formal process is approved:

1. Create a timestamped backup of the project root.
2. Make and review the change.
3. Run local preview and manual checks.
4. Confirm external links manually.
5. Deploy through the verified Netlify site/dashboard.
6. Record the change date, files changed, and result in a changelog if the client approves one.

Do not claim a semantic version or Git release until Git/versioning is established.

## 11. Common maintenance tasks

### Change visible wording

Edit `index.html`.

### Change a price

Edit the matching `<p class="price">` in `#services`.

### Change a contact destination

Edit the matching `href` in `index.html`.

Check all occurrences:

- Slide menu
- Contact section
- Home appointment CTA
- JSON-LD telephone

### Change the location/opening hours

Edit visible `#visit` text.

If location changes, also update JSON-LD address in `<head>`.

### Replace the logo

Current logo source:

`image_folder/website_logo/logo.jpeg`

The header and footer reference this file. Replace it only if the client approves the original logo change.

### Replace a gallery image

1. Add/prepare replacement.
2. Update `src` and `data-full`.
3. Update `alt`, `width`, and `height`.
4. Verify viewer behavior.

### Change animation timing

Edit `styles.css`.

Current key areas:

- `.reveal`
- `.motion-ready .motion-item`
- `@keyframes owner-emerge`
- `@keyframes spotlight`
- `@keyframes float-card`
- `@media (max-width:699px)`
- `@media (prefers-reduced-motion:reduce)`

### Change responsive breakpoint

Edit `styles.css`:

- `@media (min-width:700px)`
- `@media (max-width:699px)`

Check desktop/mobile layouts after any breakpoint change.

## 12. Troubleshooting

### `start.bat` does not start

- Confirm Python is installed.
- Confirm `py` or `python` works from Command Prompt.
- Run from the project root.
- Confirm port 8000 is not already in use.

### Browser shows blank page or missing assets

- Confirm the server was started from the project root.
- Confirm `index.html`, `styles.css`, `script.js`, and asset folders exist.
- Check browser DevTools Network tab for 404 responses.
- Confirm relative paths match exact Windows filenames/casing.

### A gallery image does not open

- Confirm `data-full` points to an existing file.
- Confirm `script.js` loaded.
- Confirm the button has `data-full`.
- Check browser console errors.

### Menu does not open/close

- Confirm `script.js` loaded.
- Confirm `.menu-button`, `.slide-menu`, `.menu-close`, and `.menu-scrim` exist.
- Check browser console errors.

### Motion does not run

- Confirm `script.js` loaded.
- Confirm browser supports IntersectionObserver.
- Confirm `motion-ready` was added.
- Confirm the element has `.motion-item` or `.reveal`.
- Check reduced-motion settings.

### External link does not open

The project does not test external links.

Manually check:

- WhatsApp URL
- Phone `tel:` destination
- Email `mailto:` destination
- Instagram URL
- Facebook URL
- Google Maps URL

## 13. Known limitations and items needing confirmation

The following are unverified from the project:

- Netlify account/site connection
- Production URL
- Connected Git provider/branch
- Domain/DNS settings
- Formal semantic versioning
- Formal changelog process
- CI/CD pipeline
- Automated tests
- Automated external-link tests
- Real-device phone testing
- WhatsApp app launch behavior
- Phone-call launch behavior
- Email client launch behavior
- Instagram/Facebook page availability
- Google Maps page availability
- Whether `important_links_and_information/` files are still needed
- Whether source/reference images in `image_folder/` are still needed
- Old external `D:\skin_hub_tattoo_webapplication_backup_20261229_*` backup folders were removed after client authorization and active-project verification
- Whether a separate Connect training project exists and where it is located

The current project also contains a `woner_image` folder name with a typo. It should not be renamed or removed without explicit approval.

## 14. Safe change checklist

Before a change:

- Create a timestamped backup.
- Identify the exact `index.html`, CSS, JS, or asset file to change.
- Confirm no existing link/data file is shared.

After a change:

- Run `start.bat`.
- Confirm HTTP 200/local page loads.
- Check desktop/mobile.
- Check horizontal overflow.
- Check menu/gallery/FAQ/contact behavior.
- Check reduced-motion behavior.
- Manually check external links.
- Record files changed and result.

