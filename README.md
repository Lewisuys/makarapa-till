# Makarapa Day till

Offline till for the Makarapa Day stand, 28 December 2026.

Install on each Android tablet: open the page in Chrome, tap the three dots, Add to Home screen, Install. Open it from the icon and choose the till.

Every sale is saved on the tablet first and then sent to the dashboard when there is signal. Do not clear Chrome's data or uninstall the app before the cash-up is done. Access codes are not in this repository.

## Files

- The live till: `index.html`, `sw.js`, `manifest.webmanifest`, the icons and `img/`.
- `source/`: what the till is built from. Change `app.js` or `template.html`, run `python3 source/build.py`, then run `test.py`.
- `source/mockup.html`: the mock-up with example sales.
- `source/database.sql`: the Supabase setup, without the access codes.
