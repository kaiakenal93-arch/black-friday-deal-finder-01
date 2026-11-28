// Friday Finder — HTML builders. Every value is escaped before it goes into the
// page. Discount % is computed from price and was, never typed in.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

const day = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    hour12: false, timeZone: "UTC",
  }) + " UTC";

const SIGNAL_CLASS = {
  "NEW LOW": "sig-new",
  STRONG: "sig-strong",
  ROUTINE: "sig-routine",
  CAUTION: "sig-caution",
};

// Category tile: an original drawn tile — initial letter on the category colour.
// No store art, no brand images, no copied logos.
const CATEGORY_COLORS = {
  Audio: "#7c3aed", TVs: "#0e7490", Laptops: "#1d4ed8", "PC gear": "#334155",
  "Phones & Tablets": "#0f766e", "Wearables & Accessories": "#be185d",
  Gaming: "#b91c1c", "Smart home": "#15803d", Kitchen: "#b45309", Home: "#a16207",
  "Tools & Auto": "#44403c", Fashion: "#9d174d", Toys: "#c2410c",
  Beauty: "#db2777", Cameras: "#1e3a8a", Pet: "#65a30d",
};

function tile(d) {
  const color = CATEGORY_COLORS[d.category] || "#334155";
  const letter = escape(d.category.charAt(0));
  return `<span class="tile" style="background:${color}" aria-hidden="true">${letter}</span>`;
}

function signalBadge(d) {
  return `<span class="sig ${SIGNAL_CLASS[d.signal]}">${escape(d.signal)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <a class="card-main" href="#/deal/${encodeURIComponent(d.id)}">
    ${tile(d)}
    <span class="card-body">
      <span class="card-title">${escape(d.title)}</span>
      <span class="card-meta">${escape(d.store)} · ${escape(d.category)}</span>
      <span class="card-price"><b>${usd(d.price)}</b> <s>${usd(d.was)}</s>
        <span class="off">-${percentOff(d)}%</span></span>
      <span class="card-save">Save ${usd(saved(d))}</span>
    </span>
  </a>
  <span class="card-badges">${signalBadge(d)}</span>
  <span class="card-evidence">${escape(d.evidence)}</span>
  <span class="card-checked">Checked ${day(d.checked)} · ${escape(d.source)}</span>
  ${d.ends ? `<span class="card-ends">${escape(d.ends)}</span>` : ""}
  <a class="card-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a>
</article>`;
}

export function cards(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. <button type="button" id="clear-filters">Clear all filters</button></p>`;
  }
  return `<div class="grid">${list.map(card).join("")}</div>`;
}

export function detail(d, all) {
  const others = all
    .filter((x) => x.category === d.category && x.id !== d.id)
    .slice(0, 3);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-top">
    ${tile(d)}
    <div>
      <h1>${escape(d.title)}</h1>
      <p class="detail-meta">${escape(d.store)} · ${escape(d.category)}</p>
      <p class="detail-badges">${signalBadge(d)}</p>
    </div>
  </div>
  <p class="detail-price"><b>${usd(d.price)}</b> <s>${usd(d.was)}</s>
    <span class="off">-${percentOff(d)}%</span>
    <span class="detail-save">You save ${usd(saved(d))}</span></p>
  <p class="detail-evidence"><b>Is it really a deal?</b> ${escape(d.evidence)}</p>
  ${d.alsoAt ? `<p class="detail-also"><b>Same product elsewhere:</b> ${escape(d.alsoAt)}</p>` : ""}
  <dl class="detail-facts">
    <div><dt>Store</dt><dd>${escape(d.store)}</dd></div>
    <div><dt>Checked</dt><dd>${day(d.checked)}</dd></div>
    <div><dt>Read in</dt><dd>${escape(d.source)}</dd></div>
    ${d.ends ? `<div><dt>Sale ends</dt><dd>${escape(d.ends)}</dd></div>` : ""}
  </dl>
  <p><a class="card-link big" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
  <p class="detail-note">Prices change fast — check the store before you buy. The price above is what the store or the named source showed at the check time.</p>
  ${others.length ? `<h2>More ${escape(d.category)}</h2><div class="grid">${others.map(card).join("")}</div>` : ""}
</article>`;
}

export function missing() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all 54 deals</a>.</p>`;
}

export function statsLine(list, total) {
  const newLows = list.filter((d) => d.signal === "NEW LOW").length;
  const best = list
    .filter((d) => d.signal !== "CAUTION")
    .reduce((m, d) => Math.max(m, percentOff(d)), 0);
  return `<p class="count" role="status">${list.length} of ${total} deals shown · ${newLows} new lows in view · biggest cut ${best}% off</p>`;
}
