# Nitesh & Bably — Wedding Invitation

A mobile-first, client-side wedding invitation for Nitesh Kumar and Bably Verma. No build step or backend is required.

## Run locally

Open `index.html` in a browser. For the smoothest experience, use VS Code Live Server or another static file server. Fonts and the venue map load from online services; the page itself is otherwise static.

## Customize

Edit the `CONFIG` object at the top of `app.js` to change the couple and family names, venue, event titles/times/dates, rituals, seven vows, footer brand, and soundtrack path. Dates use the local time of the guest's device for calendar downloads.

To add music, put a licensed instrumental track in an `assets` folder, then set `musicSrc` in `app.js` to its relative path (for example `assets/wedding-instrumental.mp3`). Audio begins only after a visitor taps the invitation or music control, as required by browser autoplay policies.

The illustrations are inline SVG or CSS/Unicode decorations. Replace or refine them in `index.html` and `styles.css`; keep decorative images lightweight and use SVG/WebP where possible. Update the Google Maps query in `app.js` if the venue has a more precise address or pin.

## Features

- Envelope opening, scratch-to-reveal date, and live countdown
- Scroll reveals, floating petals, confetti, and reduced-motion support
- Individual and combined `.ics` downloads
- Tappable ritual details and seven interactive vows
- Venue map, directions, sharing, and responsive portrait layout
