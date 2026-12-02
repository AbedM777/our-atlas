# Around the World

A private travel atlas for Abed, Mais and the family: countries, cities, trips and a wishlist on a real world map, synced live between phones. It runs in Safari, installs to the iPhone home screen and works offline.

- It uses the same Firebase project as the home-shopping app (`home-shopping-b1a4a`). Nothing needs changing in the Firebase console.
- Access works the same way as home-shopping and training: a private family code in the link (`#k=...`). All the atlas data goes in one collection, `hb_<code>_items`, which the existing `firestore.rules` already allow. The code is **not** stored in this repo.
- The first time it opens with a new code, the atlas creates Abed and Mais and loads Abed's 20 countries.

## Each phone
1. Open the family link in **Safari**, then tap Share → **Add to Home Screen**.
2. Open **Around the World** from the icon, go to **Family** and tap **This is me**.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole app |
| `lib.js` | Map engine (d3-geo Robinson projection, zoom, topojson) |
| `world.json` | Natural Earth 1:50m country borders |
| `countries.json` | 195 UN countries + territories, continents, capitals |
| `cities.json` | ~19,700 cities (population 20k+ and capitals) |
| `firebase-config.js` | Firebase web config (public by design) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline support + home-screen app |

After changing files, raise `CACHE` in `sw.js` (e.g. `our-atlas-v3`) so phones load the new version.
