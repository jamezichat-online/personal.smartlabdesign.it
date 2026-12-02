"use strict";

const companionRoutes = {
  cronache: "chronicle", missioni: "quest", codex: "codex", mappa: "map",
  leggende: "legends", master: "master", live: "live"
};
const roman = ["I", "II", "III", "IV", "V"];
const heroOrder = ["j", "aramil", "kaleb", "cagliostro", "turok", "durnim"];
const chapterHref = index => "#cronache/" + campaign.chapters[index].id;
const codexHref = id => "#codex/" + id;
const questHref = id => "#missioni/" + id;
const placeHref = id => "#mappa/" + id;
const heroHref = id => "#personaggio/" + id;

function linked(text, href, className = "") {
  const link = el("a", className, text);
  link.href = href;
  return link;
}

function control(text, className, onClick) {
  const button = el("button", className, text);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function chapterArt(chapter, decorative = false) {
  const tag = decorative ? "span" : "div";
  const scene = el(tag, "campaign-art");
  scene.dataset.scene = chapter.image;
  const image = el(tag, "campaign-art-image");
  if (decorative) scene.setAttribute("aria-hidden", "true");
  else {
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", chapter.alt || chapter.title);
  }
  scene.append(image);
  return scene;
}

function relations(label, entries) {
  if (!entries.length) return null;
  const wrapper = el("div", "relation-set");
  wrapper.append(el("h3", "eyebrow", label));
  const links = el("ul", "relation-list");
  for (const [title, href] of entries) {
    const item = el("li");
    item.append(linked(title, href));
    links.append(item);
  }
  wrapper.append(links);
  return wrapper;
}

function renderChronicle(id) {
  const index = Math.max(0, campaign.chapters.findIndex(chapter => chapter.id === id));
  const chapter = campaign.chapters[index];
  const chapterIndex = $("#chapter-index");
  if (!chapterIndex.children.length) {
    campaign.chapters.forEach(({title}, i) => {
      const link = linked(title, chapterHref(i), "chapter-link");
      link.prepend(el("span", "chapter-numeral", roman[i]));
      chapterIndex.append(link);
    });
  }
  [...chapterIndex.children].forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  const content = $("#chapter-content");
  const art = chapterArt(chapter);
  const title = el("div", "scene-title");
  title.append(el("p", "eyebrow", ["Capitolo " + roman[index], chapter.place].filter(Boolean).join(" · ")), el("h2", "", chapter.title));
  const read = control("Esplora il capitolo →", "primary", () => {
    beats.focus({preventScroll: true});
    beats.scrollIntoView({block: "start"});
  });
  title.append(el("p", "chapter-deck", chapter.beats[0][1]), read);
  art.append(title);
  const beats = el("ol", "chronicle-beats");
  beats.tabIndex = -1;
  chapter.beats.forEach(([heading, copy]) => {
    const beat = el("li", "chronicle-beat");
    beat.append(el("h3", "", heading), el("p", "", copy));
    beats.append(beat);
  });
  const heroes = heroOrder.map(hero => [characters.find(character => character.id === hero).name, heroHref(hero)]);
  const codex = campaign.codex.filter(item => item.chapter === index && item.type !== "Luoghi");
  const crossLinks = el("div", "chronicle-relations");
  [
    relations("I Campioni", heroes),
    relations("Luoghi", campaign.locations.filter(location => location.chapters.includes(index)).map(location => [location.title, placeHref(location.id)])),
    relations("Nel Codex", codex.map(entry => [entry.title, codexHref(entry.id)])),
    relations("Missioni e piste", campaign.quests.filter(quest => quest.chapter === index).map(quest => [quest.title, questHref(quest.id)])),
    relations("Scene memorabili", campaign.legends.map((legend, i) => ({...legend, i})).filter(legend => legend.chapter === index).map(legend => [legend.title, "#leggende/" + (legend.i + 1)]))
  ].filter(Boolean).forEach(group => crossLinks.append(group));
  const footer = el("footer", "chapter-footer");
  footer.append(el("p", "source-note", chapter.note + " · Dossier, pp. " + chapter.pages));
  if (index + 1 < campaign.chapters.length) footer.append(linked(campaign.chapters[index + 1].title + " →", chapterHref(index + 1), "secondary"));
  content.replaceChildren(art, beats, crossLinks, footer);
}

const archiveSettings = {
  quest: {selected: "Tutte", all: "Tutte", list: campaign.quests, filters: ["Attive", "Completate", "Indizi", "Questioni irrisolte", "Ipotesi", "Lungo termine"]},
  codex: {selected: "Tutti", all: "Tutti", list: campaign.codex, filters: ["NPC", "Divinità", "Alleati", "Antagonisti", "Fazioni", "Creature", "Luoghi"]}
};
const normalizeSearch = value => value.toLocaleLowerCase("it").normalize("NFD").replace(/\p{Diacritic}/gu, "");

function archiveEntry(entry, kind, expanded) {
  const row = el("details", "archive-entry");
  row.id = kind + "-" + entry.id;
  row.dataset.type = entry.type;
  row.open = expanded;
  const summary = el("summary");
  const chapter = entry.chapter !== undefined ? campaign.chapters[entry.chapter] : null;
  const artwork = kind === "quest" ? chapter : entry.image ? entry : null;
  let illustration;
  if (artwork) {
    illustration = chapterArt(artwork, true);
  } else if (entry.type === "Divinità" && entry.hero) {
    illustration = el("img", "archive-emblem");
    illustration.src = sigilURL(entry.hero);
    illustration.alt = "";
  } else {
    illustration = el("span", "archive-stamp", entry.type.slice(0, 1));
    illustration.setAttribute("aria-hidden", "true");
  }
  const cover = el("span", "archive-cover");
  cover.append(illustration);
  const label = el("span", "archive-label");
  label.append(el("span", "archive-type", entry.type), el("span", "archive-title", entry.title));
  if (kind === "quest") label.append(el("span", "archive-excerpt", entry.copy));
  const toggle = el("span", "archive-toggle", "+");
  toggle.setAttribute("aria-hidden", "true");
  summary.append(cover, label, toggle);
  const body = el("div", "archive-body");
  if (kind === "codex") body.append(el("p", "", entry.copy));
  const links = [];
  if (entry.chapter !== undefined) links.push([campaign.chapters[entry.chapter].title, chapterHref(entry.chapter)]);
  if (entry.hero) links.push([characters.find(character => character.id === entry.hero).name, heroHref(entry.hero)]);
  if (entry.location) links.push(["Apri nell’atlante", placeHref(entry.location)]);
  for (const ref of entry.related || []) {
    const related = campaign.codex.find(item => item.id === ref);
    if (related) links.push([related.title, codexHref(ref)]);
  }
  if (links.length) body.append(relations("Collegamenti", links));
  const page = entry.dossierPages?.join(", ") || (entry.chapter !== undefined ? campaign.chapters[entry.chapter].pages : entry.hero ? campaign.heroes[entry.hero].page : 2);
  body.append(el("p", "source-note", "Dossier · " + page));
  row.append(summary, body);
  return row;
}

function renderArchive(kind, id = "") {
  const settings = archiveSettings[kind];
  const filters = $("#" + kind + "-filters");
  const output = $("#" + kind + "-list");
  const query = $("#codex-query");
  if (id && settings.list.some(entry => entry.id === id)) {
    settings.selected = settings.all;
    if (kind === "codex") query.value = "";
  }
  if (!filters.children.length) {
    for (const label of [settings.all, ...settings.filters]) {
      const button = control(label, "filter-button", () => {
        settings.selected = label;
        if (location.hash.includes("/")) history.replaceState(null, "", kind === "quest" ? "#missioni" : "#codex");
        renderArchive(kind);
      });
      filters.append(button);
    }
  }
  [...filters.children].forEach(button => button.setAttribute("aria-pressed", String(button.textContent === settings.selected)));
  const needle = kind === "codex" ? normalizeSearch(query.value.trim()) : "";
  const visible = settings.list.filter(entry => {
    if (settings.selected !== settings.all && entry.type !== settings.selected) return false;
    const related = (entry.related || []).map(id => campaign.codex.find(item => item.id === id)?.title);
    return normalizeSearch([entry.title, entry.copy, entry.type, ...related].join(" ")).includes(needle);
  });
  output.replaceChildren(...visible.map(entry => archiveEntry(entry, kind, entry.id === id)));
  if (!visible.length) output.append(el("p", "archive-empty", "Nessuna voce corrispondente."));
  if (kind === "codex") $("#codex-count").textContent = visible.length === 1 ? "1 voce" : visible.length + " voci";
  if (id) requestAnimationFrame(() => document.getElementById(kind + "-" + id)?.querySelector("summary")?.focus({preventScroll: false}));
}

let legendIndex = 0;
function renderLegend(index) {
  legendIndex = (index + campaign.legends.length) % campaign.legends.length;
  const legend = campaign.legends[legendIndex];
  const art = chapterArt(campaign.chapters[legend.chapter]);
  const figures = el("div", "legend-figures");
  legend.heroes.forEach(id => {
    const character = characters.find(hero => hero.id === id);
    const image = portrait(character);
    image.style.setProperty("--stature", character.size[2]);
    image.loading = "lazy";
    figures.append(image);
  });
  const headline = el("div", "scene-title");
  headline.append(el("p", "eyebrow", campaign.chapters[legend.chapter].title), el("h2", "", legend.title), el("p", "legend-copy", legend.copy), linked("Leggi la cronaca", chapterHref(legend.chapter), "secondary"));
  art.append(figures, headline);
  $("#legend-stage").replaceChildren(art);
  $("#legend-position").textContent = (legendIndex + 1) + " / " + campaign.legends.length;
}

function enlargeLegend() {
  const dialog = el("dialog", "legend-dialog");
  dialog.setAttribute("aria-label", campaign.legends[legendIndex].title);
  const close = control("Chiudi", "secondary", () => dialog.close());
  const copy = $("#legend-stage").firstElementChild.cloneNode(true);
  copy.querySelector("a").addEventListener("click", () => dialog.close());
  dialog.append(copy, close);
  dialog.addEventListener("close", () => dialog.remove(), {once: true});
  document.body.append(dialog);
  dialog.showModal();
}

function renderCompanion(view, id) {
  if (view === "chronicle") renderChronicle(id);
  if (view === "quest" || view === "codex") renderArchive(view, id);
  if (view === "map") renderMap(id);
  if (view === "legends") renderLegend(/^\d+$/.test(id) && Number(id) <= campaign.legends.length && Number(id) > 0 ? Number(id) - 1 : 0);
}

function initializeCompanion() {
  $("#codex-query").addEventListener("input", () => {
    if (location.hash.startsWith("#codex/")) history.replaceState(null, "", "#codex");
    renderArchive("codex");
  });
  initializeAtlas();
  $("#legend-prev").addEventListener("click", () => { location.hash = "#leggende/" + ((legendIndex + campaign.legends.length - 1) % campaign.legends.length + 1); });
  $("#legend-next").addEventListener("click", () => { location.hash = "#leggende/" + ((legendIndex + 1) % campaign.legends.length + 1); });
  $("#legend-enlarge").addEventListener("click", enlargeLegend);
}

let storyFrame = 0;
const restrainedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function updateStoryDepth() {
  storyFrame = 0;
  if (restrainedMotion.matches || document.hidden) return;
  const scene = document.querySelector("#chronicle:not([hidden]) .campaign-art");
  if (!scene) return;
  const {top, bottom, height} = scene.getBoundingClientRect();
  if (bottom < 0 || top > window.innerHeight || !height) return;
  scene.style.setProperty("--reveal-drift", Math.max(-28, Math.min(28, -top * .07)) + "px");
}
window.addEventListener("scroll", () => {
  if (!storyFrame && !restrainedMotion.matches) storyFrame = requestAnimationFrame(updateStoryDepth);
}, {passive:true});
