# Algarve Activities

One map of things to do in the Algarve. Choose an activity, click a place, get a tip, directions and, for surf beaches, a live webcam.

Online: https://burgasha.github.io/AlgarveActivities/ (GitHub Pages shows whatever is pushed to `main`, about a minute later).

- `start.cmd` shows it on this computer (needs Python). Opening `index.html` directly leaves the map background empty, because OpenStreetMap wants to know which site is asking.
- `places.js` holds every place. Add or change one there; nothing else needs to change.
- `app.js`, `style.css` and `index.html` are the page. There is no build step.
- `vendor/leaflet` is the map library, Leaflet 1.9.4 (BSD licence).

Map data: OpenStreetMap contributors. Webcams: links to MEO Beachcam.
