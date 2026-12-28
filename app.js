"use strict";

const ICONS = {
  surf:    '<path d="M2 17c3 0 3-2 6-2s3 2 6 2 3-2 6-2M3 11c2-6 9-8 14-4-4 0-6 2-5 5"/>',
  climb:   '<path d="M3 20 10 5l4 7 2-3 5 11z"/>',
  hike:    '<path d="M8 3v7l-3 4v4h15v-2c0-2-5-2-6-5V3zM5 21h15"/>',
  golf:    '<path d="M9 19V3l9 4-9 4M5 20h12"/>',
  trees:   '<path d="M12 21v-7M12 3 5 14h14z"/>',
  bowling: '<circle cx="12" cy="12" r="9"/><path d="M10 7v.01M14 7v.01M12 11v.01"/>',
  boat:    '<path d="M3 15h18l-3 5H6zM12 15V3l6 9h-6"/>',
  swim:    '<circle cx="18" cy="8" r="2"/><path d="M4 13l6-6 6 6M2 19c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/>',
  slides:  '<path d="M5 21V4h4c0 8 4 11 12 11M5 10h5M5 16h9M17 20h4"/>',
  escape:  '<circle cx="8" cy="8" r="5"/><path d="M12 12l8 8M17 17l3-3"/>'
};
const icon = cat => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[cat]}</svg>`;
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const chosen = new Set();   // no category chosen means all of them
let open = null;
const visible = p => !chosen.size || chosen.has(p.cat);

const map = L.map("map", { zoomSnap: 0.5, minZoom: 8 });
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const markers = new Map(PLACES.map(p => {
  const marker = L.marker(p.at, {
    title: p.name, alt: p.name, riseOnHover: true,
    icon: L.divIcon({ className: "pin", iconSize: [34, 34], html: icon(p.cat) })
  });
  marker.on("add", () => marker.getElement().style.setProperty("--c", CATEGORIES[p.cat].colour));
  marker.on("click", () => select(p.id, false));
  return [p.id, marker];
}));

function directions(p) {
  const goal = p.address || p.at.join(",");
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(goal);
}

function details(p) {
  const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
  return `<div class="more">
    <p>${esc(p.tip)}</p>
    ${p.when ? `<p class="when">${esc(p.when)}</p>` : ""}
    ${p.warn ? `<p class="warn">${esc(p.warn)}</p>` : ""}
    ${p.note ? `<p class="small">${esc(p.note)}</p>` : ""}
    ${p.about ? '<p class="small">The pin is approximate.</p>' : ""}
    ${p.local ? '<p class="small">Recommended by a local.</p>' : ""}
    <div class="links">
      ${p.cam ? link(p.cam, p.camName || "Live webcam") : ""}
      ${link(directions(p), "Directions")}
      ${p.site ? link(p.site, p.siteName || "Website") : ""}
    </div></div>`;
}

function draw() {
  const shown = PLACES.filter(visible);
  $("count").textContent = shown.length + (shown.length === 1 ? " place" : " places");
  $("list").innerHTML = shown.map(p => `
    <li data-id="${p.id}" class="${p.id === open ? "open" : ""}" style="--c:${CATEGORIES[p.cat].colour}">
      <button class="row" aria-expanded="${p.id === open}">${icon(p.cat)}<span><b>${esc(p.name)}</b><span>${esc(p.town)}</span></span></button>
      ${p.id === open ? details(p) : ""}
    </li>`).join("");
  for (const p of PLACES) {
    const marker = markers.get(p.id);
    if (visible(p)) marker.addTo(map); else marker.remove();
    marker.getElement()?.classList.toggle("on", p.id === open);
  }
  for (const b of $("filters").children)
    b.setAttribute("aria-pressed", b.dataset.cat ? chosen.has(b.dataset.cat) : !chosen.size);
}

function fit() {
  map.fitBounds(L.latLngBounds(PLACES.filter(visible).map(p => p.at)), { padding: [36, 36], maxZoom: 13, animate: !still });
}

// A click in the list moves the map; a click on a pin moves the list.
function select(id, moveMap) {
  const p = PLACES.find(x => x.id === id);
  if (!p) return;
  open = open === id && moveMap ? null : id;
  if (!visible(p)) chosen.clear();
  draw();
  history.replaceState(null, "", open ? "#" + open : location.pathname + location.search);
  if (!open) return;
  if (moveMap) map.setView(p.at, Math.max(map.getZoom(), 12), { animate: !still });
  const li = document.querySelector(`li[data-id="${id}"]`), panel = $("panel");
  if (!moveMap) panel.scrollTo({ top: li.offsetTop - 8, behavior: still ? "auto" : "smooth" });
  else li.scrollIntoView({ block: "nearest" });
}

$("filters").innerHTML = '<button class="all">All</button>' + Object.entries(CATEGORIES).map(([key, c]) =>
  `<button data-cat="${key}" style="--c:${c.colour}">${icon(key)}${esc(c.name)}</button>`).join("");
$("filters").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const cat = b.dataset.cat;
  if (!cat) chosen.clear(); else if (!chosen.delete(cat)) chosen.add(cat);
  if (open && !visible(PLACES.find(p => p.id === open))) open = null;
  draw();
  fit();
  $("panel").scrollTop = 0;
});
$("list").addEventListener("click", e => {
  const row = e.target.closest(".row");
  if (!row) return;
  const id = row.parentElement.dataset.id;
  select(id, true);
  document.querySelector(`li[data-id="${id}"] .row`)?.focus({ preventScroll: true });
});
$("foot").textContent = `Checked in ${CHECKED}. Opening times and access rules change, so confirm before a long drive.`;

fit();
draw();
if (location.hash) {
  const id = location.hash.slice(1), p = PLACES.find(x => x.id === id);
  if (p) { map.setView(p.at, 12, { animate: false }); select(id, false); }
}
