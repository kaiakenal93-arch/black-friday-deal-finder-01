// Friday Finder — the app: search, filters, sort and hash-route detail pages.
// All state lives in this file; views.js only builds HTML strings. No network:
// the whole board is in data.js, and every link out goes to the store itself.

import { deals, CATEGORIES, STORES } from "./data.js";
import { cards, detail, missing, statsLine, percentOff, saved } from "./views.js";

const app = document.getElementById("app");

const SIGNAL_RANK = { "NEW LOW": 0, STRONG: 1, CAUTION: 2, ROUTINE: 3 };

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "best",
};

function sortDeals(list) {
  const arr = [...list];
  switch (state.sort) {
    case "pct":
      return arr.sort((a, b) => percentOff(b) - percentOff(a));
    case "saved":
      return arr.sort((a, b) => saved(b) - saved(a));
    case "low":
      return arr.sort((a, b) => a.price - b.price);
    case "high":
      return arr.sort((a, b) => b.price - a.price);
    case "best":
    default:
      return arr.sort(
        (a, b) =>
          SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] ||
          percentOff(b) - percentOff(a) ||
          saved(b) - saved(a),
      );
  }
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  return sortDeals(
    deals.filter(
      (d) =>
        (state.category === "All" || d.category === state.category) &&
        (state.store === "All" || d.store === state.store) &&
        percentOff(d) >= state.minOff &&
        (q === "" ||
          `${d.title} ${d.store} ${d.category} ${d.signal}`.toLowerCase().includes(q)),
    ),
  );
}

function chip(value, label, group) {
  const active = state[group] === value ? " aria-pressed=\"true\" class=\"chip on\"" : " class=\"chip\"";
  return `<button type="button" data-group="${group}" data-value="${escapeAttr(value)}"${active}>${escapeHtml(label)}</button>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function escapeAttr(s) {
  return String(s).replace(/"/g, "&quot;");
}

function listView() {
  const list = filtered();
  const newLows = deals.filter((d) => d.signal === "NEW LOW").length;
  const bestCut = deals
    .filter((d) => d.signal !== "CAUTION")
    .reduce((m, d) => Math.max(m, percentOff(d)), 0);
  return `
<section class="stats" aria-label="Board stats">
  <div><b>${deals.length}</b><span>verified deals</span></div>
  <div><b>${STORES.length}</b><span>stores</span></div>
  <div><b>${CATEGORIES.length}</b><span>categories</span></div>
  <div><b>${newLows}</b><span>new lows</span></div>
  <div><b>${bestCut}%</b><span>biggest real cut</span></div>
</section>
<section class="controls" aria-label="Search and filters">
  <label class="search">Search deals
    <input type="search" id="q" placeholder="Try “AirPods”, “TV” or “Hoka”…" value="${escapeAttr(state.query)}" autocomplete="off">
  </label>
  <div class="cats" role="group" aria-label="Category">
    ${chip("All", "All categories", "category")}
    ${CATEGORIES.map((c) => chip(c, c, "category")).join("")}
  </div>
  <div class="row">
    <label>Store
      <select id="store">
        <option value="All">All stores</option>
        ${STORES.map((s) => `<option value="${escapeAttr(s)}"${state.store === s ? " selected" : ""}>${escapeHtml(s)}</option>`).join("")}
      </select>
    </label>
    <fieldset class="off-filter"><legend>Discount</legend>
      <button type="button" data-group="minOff" data-value="0" class="chip${state.minOff === 0 ? " on" : ""}">Any</button>
      <button type="button" data-group="minOff" data-value="30" class="chip${state.minOff === 30 ? " on" : ""}">≥ 30% off</button>
      <button type="button" data-group="minOff" data-value="50" class="chip${state.minOff === 50 ? " on" : ""}">≥ 50% off</button>
    </fieldset>
    <label>Sort
      <select id="sort">
        <option value="best"${state.sort === "best" ? " selected" : ""}>Best deal first</option>
        <option value="pct"${state.sort === "pct" ? " selected" : ""}>Biggest % off</option>
        <option value="saved"${state.sort === "saved" ? " selected" : ""}>Biggest $ saved</option>
        <option value="low"${state.sort === "low" ? " selected" : ""}>Price: low to high</option>
        <option value="high"${state.sort === "high" ? " selected" : ""}>Price: high to low</option>
      </select>
    </label>
  </div>
</section>
${statsLine(list, deals.length)}
<div id="results">${cards(list)}</div>`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Finder`;
    app.innerHTML = found ? detail(found, deals) : missing();
  } else {
    document.title = "Friday Finder — real Black Friday deals, checked 28 Nov 2026";
    app.innerHTML = listView();
    const q = app.querySelector("#q");
    q.addEventListener("input", () => {
      state.query = q.value;
      refreshResults();
    });
    app.querySelector("#store").addEventListener("change", (e) => {
      state.store = e.target.value;
      render();
    });
    app.querySelector("#sort").addEventListener("change", (e) => {
      state.sort = e.target.value;
      render();
    });
    app.querySelectorAll("[data-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.group;
        state[group] = group === "minOff" ? Number(btn.dataset.value) : btn.dataset.value;
        render();
      });
    });
    const clear = app.querySelector("#clear-filters");
    if (clear) clear.addEventListener("click", resetFilters);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function refreshResults() {
  const list = filtered();
  const count = app.querySelector(".count");
  if (count) count.outerHTML = statsLine(list, deals.length);
  const results = app.querySelector("#results");
  if (results) {
    results.innerHTML = cards(list);
    const clear = results.querySelector("#clear-filters");
    if (clear) clear.addEventListener("click", resetFilters);
  }
}

function resetFilters() {
  state.query = "";
  state.category = "All";
  state.store = "All";
  state.minOff = 0;
  state.sort = "best";
  render();
}

// Shareable filter URLs: ?category=TVs&minOff=50&store=Best+Buy&sort=pct&q=tv
// Every param is validated against the known lists; anything else is ignored,
// so a bad link can never break the board. Runs once, before the first render.
function applyUrlParams() {
  if (typeof location === "undefined" || !location.search) return;
  let params;
  try {
    params = new URLSearchParams(location.search);
  } catch {
    return;
  }
  const category = params.get("category");
  if (category !== null && (category === "All" || CATEGORIES.includes(category))) {
    state.category = category;
  }
  const store = params.get("store");
  if (store !== null && (store === "All" || STORES.includes(store))) {
    state.store = store;
  }
  const minOff = params.get("minOff");
  if (minOff !== null) {
    const n = Number(minOff);
    if (n === 0 || n === 30 || n === 50) state.minOff = n;
  }
  const sort = params.get("sort");
  if (sort !== null && ["best", "pct", "saved", "low", "high"].includes(sort)) {
    state.sort = sort;
  }
  const q = params.get("q");
  if (q !== null) state.query = q.slice(0, 100);
}

applyUrlParams();
window.addEventListener("hashchange", render);
render();

// Exported for the local test harness (test-app-logic.mjs); the page does not use these.
export { filtered, sortDeals, state };
