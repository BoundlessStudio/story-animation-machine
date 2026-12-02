"use strict";
const stories = window.ATLAS;
const main = document.querySelector("main");
const dialog = document.querySelector("#search-dialog");
const query = document.querySelector("#query");
const results = document.querySelector("#search-results");
const featured = [
  "daughter-of-the-sun",
  "before-she-paints-the-ending",
  "seven-on-a-cushion",
  "after-the-party",
  "the-credit-book",
  "visibly-cold",
];
const excerpts = {
  "daughter-of-the-sun":
    "“I had watched my mother become perfect one anniversary at a time.”",
  "before-she-paints-the-ending":
    "A pirate climbs through the library returns slot in search of the princess who can paint an ending.",
  "seven-on-a-cushion":
    "A palace clerk brings his queen seven pears. Under her enchantment, he would have brought her the moon.",
  "after-the-party":
    "An expedition is over. Then a voice speaks from a guild recording, and the accounting begins.",
  "the-credit-book":
    "When the guild measures her cookshop, Grandma finds a way to take the waterfront with her.",
  "visibly-cold":
    "Robin can wear any face. Ruth still knows when Robin needs a warmer coat.",
};
const focus = {
  "daughter-of-the-sun": 51,
  "before-she-paints-the-ending": 67,
  "seven-on-a-cushion": 34,
  "after-the-party": 41,
  "the-credit-book": 40,
  "visibly-cold": 37,
};
const drawings = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',
  users:
    '<circle cx="9" cy="8" r="3.4"/><path d="M2 20v-2a6.7 6.7 0 0 1 13.4 0v2M16 5a3.5 3.5 0 0 1 0 6.5m1 2a5 5 0 0 1 4 5V20"/>',
  book: '<path d="M2 4c4-.5 7 .4 10 3 3-2.6 6-3.5 10-3v15c-3.5-.6-7 .4-10 3-3-2.6-6.5-3.6-10-3zM12 7v15"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  x: '<path d="m5 5 14 14M19 5 5 19"/>',
};
function icon(name) {
  return (
    '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    drawings[name] +
    "</svg>"
  );
}
function esc(val) {
  return String(val).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
}
function count(n, label) {
  return (
    n + " " + (n === 1 ? label : label === "story" ? "stories" : label + "s")
  );
}
function storyLink(s) {
  return "#/story/" + encodeURIComponent(s.id);
}
function sheetLink(s, c) {
  return storyLink(s) + "/" + encodeURIComponent(c.id);
}
function file(s, id, ext) {
  return (
    "sheets/" + encodeURIComponent(s.id) + "/" + encodeURIComponent(id) + ext
  );
}
function meta(s) {
  return (
    '<div class="meta"><span>' +
    icon("users") +
    count(s.characters.length, "character") +
    "</span></div>"
  );
}
function preferred(s) {
  const index = featured.indexOf(s.id);
  return index < 0 ? Infinity : index;
}
const picks = [...stories].sort(
  (a, b) => preferred(a) - preferred(b) || a.title.localeCompare(b.title),
);
let spotlight = 0,
  order = "featured",
  layout = "grid",
  chosenStory = "";
function hero() {
  const s = picks[spotlight];
  if (!s) return "";
  const title =
    s.id === "daughter-of-the-sun"
      ? "Daughter of<br><em>the Sun</em>"
      : esc(s.title);
  return (
    '<article class="hero" style="--focus:' +
    (focus[s.id] || 50) +
    '%"><img class="hero-art" fetchpriority="high" src="' +
    esc(s.cover) +
    '" alt=""><div class="hero-copy"><div class="kicker">Featured story</div><h1>' +
    title +
    "</h1><p>" +
    esc(
      excerpts[s.id] ||
        count(s.characters.length, "character") + " in the story collection.",
    ) +
    '</p><a class="action" href="' +
    storyLink(s) +
    '">' +
    icon("book") +
    'Explore cast</a></div><div class="feature-controls" aria-label="Featured stories">' +
    picks
      .map(
        (p, i) =>
          '<button aria-label="Feature ' +
          esc(p.title) +
          '" aria-pressed="' +
          (i === spotlight) +
          '" data-spot="' +
          i +
          '"></button>',
      )
      .join("") +
    "</div></article>"
  );
}
function layoutChoice() {
  return (
    '<div class="group" aria-label="Layout">' +
    ["grid", "list"]
      .map(
        (x) =>
          '<button data-layout="' +
          x +
          '" aria-label="' +
          x +
          ' layout" title="' +
          x +
          ' layout" aria-pressed="' +
          (x === layout) +
          '">' +
          icon(x) +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
function storyCard(s) {
  return (
    '<a class="story-card" href="' +
    storyLink(s) +
    '" style="--focus:' +
    (focus[s.id] || 50) +
    '%"><div class="cover-wrap"><img loading="lazy" src="' +
    esc(s.cover) +
    '" alt=""></div><div class="card-copy"><h3>' +
    esc(s.title) +
    "</h3>" +
    meta(s) +
    "</div></a>"
  );
}
function personCard(s, c, showStory = false) {
  return (
    '<a class="person" href="' +
    sheetLink(s, c) +
    '"><img loading="lazy" src="' +
    file(s, c.id, ".portrait.webp") +
    '" alt=""><div class="card-copy">' +
    (showStory ? '<p class="series">' + esc(s.title) + "</p>" : "") +
    "<h3>" +
    esc(c.name) +
    '</h3><div class="meta">' +
    esc(c.label) +
    "</div></div></a>"
  );
}
function select(label, field, pairs, value) {
  return (
    '<label class="select"><select aria-label="' +
    label +
    '" id="' +
    field +
    '">' +
    pairs
      .map(
        ([k, t]) =>
          '<option value="' +
          esc(k) +
          '"' +
          (value === k ? " selected" : "") +
          ">" +
          esc(t) +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function library() {
  const sorted = [...picks];
  if (order === "title") sorted.sort((a, b) => a.title.localeCompare(b.title));
  if (order === "cast") sorted.sort((a, b) => b.characters.length - a.characters.length);
  main.innerHTML =
    '<div id="spotlight">' +
    hero() +
    '</div><section class="collection"><div class="section-head"><div class="heading-line"><h2>Story library</h2><span class="count">' +
    count(stories.length, "story") +
    '</span></div><div class="controls">' +
    select(
      "Sort stories",
      "sort",
      [
        ["featured", "Featured first"],
        ["title", "Title A–Z"],
        ["cast", "Largest cast"],
      ],
      order,
    ) +
    layoutChoice() +
    '</div></div><p class="collection-guide">Each character has one main reference sheet with front and back views.</p><div class="stories ' +
    layout +
    '">' +
    sorted.map(storyCard).join("") +
    "</div></section>";
}
function storyPage(s) {
  main.innerHTML =
    '<div class="breadcrumb"><a href="#/">Story library</a><span>/</span>' +
    esc(s.title) +
    '</div><header class="story-heading" style="--focus:' +
    (focus[s.id] || 50) +
    '%"><div><div class="kicker">Story collection</div><h1>' +
    esc(s.title) +
    "</h1>" +
    meta(s) +
    '</div><img src="' +
    esc(s.cover) +
    '" alt=""></header><section><div class="section-head"><div class="heading-line"><h2>Characters</h2><span class="count">' +
    s.characters.length +
    "</span></div>" +
    layoutChoice() +
    '</div><div class="cast ' +
    layout +
    '">' +
    s.characters.map((c) => personCard(s, c)).join("") +
    "</div></section>";
}
function characterIndex() {
  const filtered = stories
    .filter((s) => !chosenStory || s.id === chosenStory)
    .flatMap((s) => s.characters.map((c) => ({ s, c })))
    .sort((a, b) => a.c.name.localeCompare(b.c.name));
  main.innerHTML =
    '<header class="page-head"><h1>Character index</h1><div class="meta">' +
    count(filtered.length, "character") +
    '</div></header><div class="section-head"><div class="controls">' +
    select(
      "Filter by story",
      "story-filter",
      [["", "All stories"], ...stories.map((s) => [s.id, s.title])],
      chosenStory,
    ) +
    "</div>" +
    layoutChoice() +
    '</div><div class="cast ' +
    layout +
    '">' +
    filtered.map(({ s, c }) => personCard(s, c, true)).join("") +
    "</div>";
}
function sheetPage(story, character) {
  const art = file(story, character.id, ".webp");
  main.innerHTML =
    '<div class="breadcrumb"><a href="#/">Story library</a><span>/</span><a href="' +
    storyLink(story) + '">' + esc(story.title) + '</a></div>' +
    '<header class="viewer-title"><h1>' + esc(character.name) + '</h1></header>' +
    '<article class="viewer-main"><div class="viewer-bar"><h2>' + esc(character.label) +
    '</h2><a href="' + art + '" target="_blank" rel="noopener">' + icon("expand") +
    'Full size</a></div><div class="sheet-stage"><a href="' + art +
    '" target="_blank" rel="noopener" aria-label="Open full-size reference sheet"><img src="' +
    art + '" alt="' + esc(character.name + " — " + character.label + ", front and back views") +
    '"></a></div><div class="viewer-note"><h2>Story context</h2><p>' +
    esc(character.note) + '</p></div></article>';
}
function route(scroll = true) {
  const pieces = location.hash
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean)
    .map((x) => {
      try {
        return decodeURIComponent(x);
      } catch {
        return "";
      }
    });
  let title = "Story library";
  const s = stories.find((s) => s.id === pieces[1]);
  const c = s?.characters.find((c) => c.id === pieces[2]);
  if (pieces[0] === "characters") {
    characterIndex();
    title = "Character index";
  } else if (pieces[0] === "story" && c) {
    if (pieces.length > 3) history.replaceState(null, "", sheetLink(s, c));
    sheetPage(s, c);
    title = c.name;
  } else if (pieces[0] === "story" && s) {
    storyPage(s);
    title = s.title;
  } else library();
  for (const [id, active] of [
    ["library", pieces[0] !== "characters"],
    ["index", pieces[0] === "characters"],
  ]) {
    const a = document.querySelector("#nav-" + id);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  document.title = title + " · Character Atlas";
  if (scroll) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}
function search() {
  const value = query.value.trim().toLocaleLowerCase();
  const hits = [];
  for (const s of picks) {
    if (s.title.toLocaleLowerCase().includes(value))
      hits.push([
        storyLink(s),
        s.title,
        "Story · " + count(s.characters.length, "character"),
        s.cover,
      ]);
    if (!value) continue;
    for (const c of s.characters) {
      if (c.name.toLocaleLowerCase().includes(value) || c.label.toLocaleLowerCase().includes(value))
        hits.push([
          sheetLink(s, c),
          c.name,
          s.title,
          file(s, c.id, ".portrait.webp"),
        ]);
    }
  }
  results.innerHTML = hits.length
    ? hits
        .map(
          ([href, label, detail, image]) =>
            '<a class="result" href="' +
            href +
            '"><img src="' +
            esc(image) +
            '" alt=""><span>' +
            esc(label) +
            "<small>" +
            esc(detail) +
            "</small></span></a>",
        )
        .join("")
    : '<p class="empty">No matching stories or characters.</p>';
}
function openSearch() {
  if (!dialog.open) dialog.showModal();
  query.value = "";
  search();
  query.focus();
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
document.querySelector("#open-search").onclick = openSearch;
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
dialog.querySelector("[data-dismiss]").onclick = () => dialog.close();
dialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    dialog.close();
  }
});
dialog.addEventListener("click", (e) => {
  if (
    e.target.closest(".result") ||
    (e.target === dialog &&
      !e.target.closest(".dialog-head") &&
      (e.clientX < dialog.getBoundingClientRect().left ||
        e.clientX > dialog.getBoundingClientRect().right ||
        e.clientY < dialog.getBoundingClientRect().top ||
        e.clientY > dialog.getBoundingClientRect().bottom))
  )
    dialog.close();
});
query.addEventListener("input", search);
query.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const first = results.querySelector("a");
    if (first) first.click();
  }
});
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !dialog.open &&
    !e.ctrlKey &&
    !e.metaKey &&
    !["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)
  ) {
    e.preventDefault();
    openSearch();
  }
});
main.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-spot")) {
    spotlight = Number(button.dataset.spot);
    document.querySelector("#spotlight").innerHTML = hero();
    document
      .querySelector('[data-spot="' + spotlight + '"]')
      .focus({ preventScroll: true });
  }
  if (button.hasAttribute("data-layout")) {
    layout = button.dataset.layout;
    route(false);
    main
      .querySelector('[data-layout="' + layout + '"]')
      .focus({ preventScroll: true });
  }
});
main.addEventListener("change", (e) => {
  if (e.target.id === "sort") {
    order = e.target.value;
    route(false);
    document.querySelector("#sort").focus();
  }
  if (e.target.id === "story-filter") {
    chosenStory = e.target.value;
    route(false);
    document.querySelector("#story-filter").focus();
  }
});
document.querySelector("#footer-count").textContent =
  stories.length +
  " stories · " +
  count(
    stories.reduce((n, s) => n + s.characters.length, 0),
    "reference sheet",
  );
window.addEventListener("hashchange", () => route());
route(false);
