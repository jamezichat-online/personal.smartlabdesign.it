"use strict";

const apiPath = "./api/";
const editorialKinds = {chapter:"Cronaca",quest:"Missione",npc:"Codex",location:"Luogo",reveal:"Rivelazione",legend:"Leggenda"};
const sceneKinds = {standby:"Attesa",ambient:"Ambientazione",reveal:"Rivelazione",map:"Mappa tattica",artifact:"Artefatto",creature:"Creatura"};
const stageViews = {chapter:"chronicle",quest:"quest",npc:"codex",location:"map",legend:"legends"};
const apiPages = new Set(["master", "live"]);
let online = false, rendering = 0, poll = 0, lastLive = -1, currentAudio, currentMedia;

async function sessionAPI(route, options = {}) {
  const hasFile = options.file instanceof File;
  const response = await fetch(apiPath + route, {
    method:options.method || "GET",
    credentials:"same-origin",
    cache:"no-store",
    redirect:"error",
    headers:hasFile ? {"Content-Type":options.file.type, "X-Asset-Name":encodeURIComponent(options.file.name)} :
      options.value ? {"Content-Type":"application/json"} : undefined,
    body:hasFile ? options.file : options.value ? JSON.stringify(options.value) : undefined
  });
  const result = response.headers.get("content-type")?.includes("application/json") ? await response.json() : null;
  if (!response.ok || !result) throw new Error(result?.error || "Il servizio riservato non è raggiungibile.");
  return result;
}

function formField(form, title, name, input) {
  input.name = name;
  const label = el("label", "", title);
  label.append(input);
  form.append(label);
  return input;
}

function inputField(form, title, name, options = {}) {
  const input = Object.assign(el("input"), options);
  return formField(form, title, name, input);
}

function textField(form, title, name, options = {}) {
  return formField(form, title, name, Object.assign(el("textarea"), options));
}

function choose(form, title, name, choices) {
  const select = el("select");
  for (const [value, label] of choices) {
    const option = el("option", "", label);
    option.value = value;
    select.append(option);
  }
  return formField(form, title, name, select);
}

function makeForm(title, submitLabel, onSubmit) {
  const form = el("form", "ops-form");
  const submit = el("button", "primary", submitLabel);
  const output = el("p", "ops-response");
  output.setAttribute("role", "status");
  submit.type = "submit";
  form.append(el("h2", "", title));
  form.addEventListener("submit", async event => {
    event.preventDefault();
    submit.disabled = true;
    output.textContent = "Operazione in corso…";
    try {
      output.textContent = await onSubmit(Object.fromEntries(new FormData(form))) || "Aggiornato.";
    } catch (error) {
      output.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  });
  return {form, finish:() => { form.append(submit, output); return form; }};
}

function entryList(entries, onEdit, refresh) {
  const container = el("div", "ops-entries");
  const states = {draft:"Bozza", approved:"Approvata", published:"Pubblicata"};
  for (const entry of entries) {
    const row = el("article", "ops-row");
    row.append(el("p", "eyebrow", editorialKinds[entry.kind] + " · " + states[entry.status] + " · " + (entry.visibility === "master" ? "Master" : "Giocatori")));
    row.append(el("h3", "", entry.title), el("p", "", entry.body), el("p", "source-note", entry.source));
    const actions = el("div", "ops-actions");
    actions.append(control("Modifica", "secondary", () => onEdit(entry)));
    const output = el("p", "ops-response");
    output.setAttribute("role", "status");
    const next = entry.status === "draft" ? ["Approva", "approve"] :
      entry.status === "published" ? ["Ritira", "retract"] :
      entry.visibility === "players" ? ["Pubblica ai giocatori", "publish"] : null;
    if (next) {
      const button = control(next[0], "secondary", async () => {
        button.disabled = true;
        try {
          await sessionAPI("entries/" + entry.id + "/" + next[1], {method:"POST", value:{revision:entry.revision}});
          await refresh();
        } catch (error) {
          output.textContent = error.message;
        } finally {
          button.disabled = false;
        }
      });
      actions.append(button);
    }
    row.append(actions, output);
    container.append(row);
  }
  if (!entries.length) container.append(el("p", "", "Nessuna bozza in archivio."));
  return container;
}

function showEditorial(entries, host, refresh) {
  const grid = el("div", "ops-grid");
  const editor = el("div");
  function showEditor(entry) {
    const {form, finish} = makeForm(entry ? "Modifica scheda" : "Nuova scheda", "Salva bozza", async data => {
      await sessionAPI(entry ? "entries/" + entry.id : "entries",
        {method:entry ? "PUT" : "POST", value:{...data, revision:entry?.revision}});
      await refresh();
    });
    choose(form, "Categoria", "kind", Object.entries(editorialKinds)).value = entry?.kind || "chapter";
    inputField(form, "Titolo", "title", {required:true, maxLength:140}).value = entry?.title || "";
    textField(form, "Testo", "body", {required:true, maxLength:10000}).value = entry?.body || "";
    textField(form, "Fonte o riscontro", "source", {required:true, maxLength:800}).value = entry?.source || "";
    choose(form, "Visibilità", "visibility", [["master","Solo Master"],["players","Giocatori dopo pubblicazione"]]).value = entry?.visibility || "master";
    if (entry) form.append(control("Nuova scheda", "secondary", () => showEditor()));
    editor.replaceChildren(finish());
    if (entry) form.querySelector("input").focus();
  }
  showEditor();
  grid.append(editor, entryList(entries, showEditor, refresh));
  host.append(grid);
}

function showController(state, media, host, refresh) {
  const grid = el("div", "ops-grid");
  const {form, finish} = makeForm("Regia della sessione", "Trasmetti scena", async data => {
    const result = await sessionAPI("live", {method:"PUT", value:{...data, revision:state.revision}});
    Object.assign(state, result);
    headline.textContent = result.scene.title || "Schermo in attesa";
    return "Scena trasmessa. Revisione " + result.revision;
  });
  const headline = el("p", "eyebrow", state.scene.title || "Schermo in attesa");
  form.append(headline, linked("Apri lo schermo condiviso", "#live", "secondary"));
  choose(form, "Tipo di scena", "type", Object.entries(sceneKinds)).value = state.scene.type;
  inputField(form, "Titolo sullo schermo", "title", {maxLength:140}).value = state.scene.title || "";
  textField(form, "Testo sullo schermo", "copy", {maxLength:1600}).value = state.scene.copy || "";
  choose(form, "Ambientazione", "chapter", [["","Nessuna"], ...campaign.chapters.map(chapter => [chapter.image,chapter.title])]).value = state.scene.chapter || "";
  choose(form, "Campione da mostrare", "hero", [["","Nessuno"], ...characters.map(hero => [hero.id,hero.name])]).value = state.scene.hero || "";
  for (const [name, title, format] of [["imageId","Mappa, creatura o artefatto","image/"],["audioId","Soundscape","audio/"]]) {
    const choices = media.filter(asset => asset.mime.startsWith(format)).map(asset => [asset.id, asset.name]);
    choose(form, title, name, [["","Nessuno"], ...choices]).value = state.scene[name] || "";
  }
  const uploader = makeForm("Asset riservati", "Carica su R2", async data => {
    if (!data.asset.size) throw new Error("Scegli un file.");
    await sessionAPI("media", {method:"POST", file:data.asset});
    await refresh();
  });
  inputField(uploader.form, "Immagine o audio autorizzato (max 12 MB)", "asset", {required:true, type:"file", accept:"image/webp,image/png,image/jpeg,audio/mpeg,audio/wav,audio/ogg,audio/mp4"});
  grid.append(finish(), uploader.finish());
  host.append(grid);
}

function showNarrative(recordings, enabled, host, refresh) {
  const grid = el("div", "ops-grid");
  const registry = makeForm("Consensi di sessione", "Crea richiesta di consenso", async data => {
    const participants = data.participants.split(/[\s,;]+/).filter(Boolean);
    await sessionAPI("recordings", {method:"POST", value:{title:data.title, participants}});
    await refresh();
  });
  inputField(registry.form, "Titolo della sessione", "title", {required:true, maxLength:140});
  textField(registry.form, "Email dei partecipanti, una per riga", "participants", {required:true, maxLength:5500});
  registry.form.append(el("p", "source-note", "Ogni partecipante indicato conferma o revoca il proprio consenso in Sessione Live."));
  const panel = el("div");
  if (enabled) {
    const proposal = makeForm("AI Narrative Engine", "Genera bozze da rivedere", async data => {
      const transcript = data.transcript.trim();
      const file = data.recording;
      if (Boolean(transcript) === Boolean(file.size)) throw new Error("Inserisci una trascrizione oppure un file audio.");
      const result = await sessionAPI("recordings/" + data.session + "/propose", file.size ?
        {method:"POST", file} : {method:"POST", value:{transcript}});
      proposal.form.reset();
      return result.drafts + " bozze riservate create. Apri Contenuti per rivederle.";
    });
    const ready = recordings.filter(entry => entry.ai_state === "ready" && entry.total && entry.total === entry.consents);
    choose(proposal.form, "Sessione con tutti i consensi", "session", ready.map(entry => [entry.id, entry.title])).required = true;
    textField(proposal.form, "Trascrizione (max 26.000 caratteri)", "transcript", {maxLength:26000});
    inputField(proposal.form, "Registrazione (max 8 MB)", "recording", {type:"file", accept:"audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/webm"});
    panel.append(proposal.finish());
  } else panel.append(el("p", "status-panel", "L’elaborazione AI può essere attivata dopo la configurazione del servizio e del budget."));
  recordings.forEach(entry => {
    const row = el("div", "ops-row");
    row.append(el("h3", "", entry.title), el("p", "source-note", entry.consents + " / " + entry.total + " consensi · " + {ready:"In attesa o pronta", running:"In elaborazione", done:"Bozze generate"}[entry.ai_state]));
    panel.append(row);
  });
  grid.append(registry.finish(), panel);
  host.append(grid);
}

let masterTab = "Contenuti";
async function masterWorkspace(host, user) {
  const menu = el("div", "ops-actions master-menu");
  const panel = el("div");
  const datasets = {
    "Contenuti":["entries"],
    "Regia Live":["live","media"],
    "Sessioni e AI":["recordings"],
    "Registro modifiche":["audit"]
  };
  async function display(name) {
    masterTab = name;
    const turn = ++rendering;
    [...menu.children].forEach(button => button.setAttribute("aria-pressed", String(button.textContent === name)));
    panel.replaceChildren(el("p", "", "Caricamento…"));
    try {
      const [first, second] = await Promise.all(datasets[name].map(route => sessionAPI(route)));
      if (turn !== rendering || view !== "master") return;
      panel.replaceChildren();
      const refresh = () => display(name);
      if (name === "Contenuti") showEditorial(first, panel, refresh);
      if (name === "Regia Live") showController(first, second, panel, refresh);
      if (name === "Sessioni e AI") showNarrative(first, user.narrative, panel, refresh);
      if (name === "Registro modifiche") {
        if (!first.length) panel.append(el("p", "", "Nessuna modifica registrata."));
        first.forEach(entry => panel.append(el("p", "ops-row", entry.at + " · " + entry.action + " · revisione " + entry.revision + " · " + entry.target)));
      }
    } catch (error) {
      if (turn === rendering) panel.replaceChildren(el("p", "ops-response", error.message), control("Riprova", "secondary", () => display(name)));
    }
  }
  Object.keys(datasets).forEach(name => menu.append(control(name,"secondary", () => display(name))));
  host.replaceChildren(menu,panel);
  await display(masterTab);
}

function displayLive(screen, state) {
  if (lastLive === state.revision) return;
  lastLive = state.revision;
  const {scene} = state;
  screen.dataset.mode = scene.type;
  const visuals = [];
  if (scene.chapter) visuals.push(chapterArt(campaign.chapters.find(chapter => chapter.image === scene.chapter)));
  if (scene.imageId) {
    const image = el("img", "session-media");
    image.src = apiPath + "media/" + scene.imageId;
    image.alt = scene.title;
    visuals.push(image);
  }
  if (scene.hero) {
    const hero = characters.find(hero => hero.id === scene.hero);
    if (hero) visuals.push(portrait(hero,"",hero.name));
  }
  const audioState = currentAudio && currentMedia === scene.audioId ?
    {time:currentAudio.currentTime, playing:!currentAudio.paused, volume:currentAudio.volume} : null;
  currentMedia = scene.audioId;
  currentAudio = null;
  if (scene.audioId) {
    const audio = currentAudio = el("audio");
    audio.src = apiPath + "media/" + scene.audioId;
    audio.controls = true;
    audio.loop = true;
    audio.preload = "metadata";
    audio.setAttribute("aria-label", "Soundscape");
    if (audioState) audio.addEventListener("loadedmetadata", () => {
      audio.currentTime = audioState.time;
      audio.volume = audioState.volume;
      if (audioState.playing) audio.play().catch(() => undefined);
    }, {once:true});
    visuals.push(audio);
  }
  const heading = el("div", "scene-title");
  heading.append(el("p", "eyebrow", sceneKinds[scene.type]), el("h2", "", scene.title || "In attesa del Master"));
  if (scene.copy) heading.append(el("p", "", scene.copy));
  screen.replaceChildren(...visuals, heading);
}

function showConsents(records, host, reload) {
  if (!records.length) return;
  host.append(el("h2", "", "Consensi per le registrazioni"));
  records.forEach(record => {
    const row = el("div", "ops-row");
    const explanation = el("p", "", record.consent ? "Consenso registrato." :
      "Autorizza l’elaborazione AI dell’audio o della trascrizione di questa sessione per preparare bozze della campagna.");
    const button = control(record.consent ? "Revoca consenso" : "Autorizza elaborazione", "secondary", async () => {
      button.disabled = true;
      try {
        await sessionAPI("consents/" + record.id, {method:"PUT", value:{consent:!record.consent}});
        await reload();
      } catch (error) {
        explanation.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    });
    row.append(el("h3", "", record.title), explanation, button);
    host.append(row);
  });
}

function syncPlayerEntries(entries) {
  for (const node of document.querySelectorAll(".private-annex")) node.remove();
  for (const kind of Object.keys(stageViews)) {
    const selected = entries.filter(entry => entry.kind === kind);
    if (!selected.length) continue;
    const annex = el("section", "private-annex");
    annex.append(el("h2", "", "Aggiornamenti del Master"));
    selected.forEach(entry => {
      const row = el("details", "ops-row");
      row.append(el("summary", "", entry.title), el("p", "", entry.body), el("p", "source-note", entry.source));
      annex.append(row);
    });
    views[stageViews[kind]].append(annex);
  }
}

async function liveWorkspace(host) {
  const screen = el("div", "session-screen");
  const status = el("p", "source-note", "Connessione in corso…");
  status.setAttribute("role", "status");
  const controls = el("div", "session-controls");
  const full = control("Schermo intero", "secondary", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await screen.requestFullscreen();
    } catch {
      status.textContent = "Schermo intero non disponibile in questo browser.";
    }
  });
  const unlock = control("Riproduci soundscape", "secondary", async () => {
    if (!currentAudio) return;
    if (!currentAudio.paused) { currentAudio.pause(); return; }
    try { await currentAudio.play(); }
    catch { status.textContent = "Usa i controlli audio della scena per riprodurre il soundscape."; }
  });
  controls.append(full, unlock, status);
  const annex = el("div", "session-archive");
  host.replaceChildren(screen, controls, annex);
  lastLive = -1;
  let polling = false;
  async function tick() {
    if (view !== "live" || document.hidden || polling) return;
    polling = true;
    try {
      const state = await sessionAPI("live");
      if (view !== "live" || !screen.isConnected) return;
      displayLive(screen, state);
      status.textContent = "Sincronizzato con il Master";
      unlock.disabled = !currentAudio;
    } catch (error) {
      status.textContent = error.message + " Riconnessione automatica…";
    } finally {
      polling = false;
    }
  }
  async function showArchive() {
    const [items, consent] = await Promise.all([sessionAPI("published"), sessionAPI("consents")]);
    if (view !== "live" || !annex.isConnected) return;
    syncPlayerEntries(items);
    annex.replaceChildren();
    showConsents(consent, annex, showArchive);
    const reveals = items.filter(entry => entry.kind === "reveal");
    if (reveals.length) {
      annex.append(el("h2", "", "Rivelazioni pubblicate"));
      reveals.forEach(entry => {
        const row = el("article", "ops-row");
        row.append(el("h3", "", entry.title), el("p", "", entry.body), el("p", "source-note", entry.source));
        annex.append(row);
      });
    }
  }
  clearInterval(poll);
  poll = setInterval(tick, 2000);
  await Promise.all([tick(), showArchive()]);
}

async function connectSession() {
  const key = view;
  const host = $("#" + key + "-workspace");
  const turn = ++rendering;
  const panel = el("div", "status-panel");
  panel.append(el("p", "", "Verifica dell’accesso in corso…"));
  host.replaceChildren(panel);
  try {
    const user = await sessionAPI("me");
    if (turn !== rendering || view !== key) return;
    online = true;
    if (key === "master") {
      if (user.role !== "master") {
        panel.replaceChildren(el("p", "", "Questa area richiede il ruolo Master."), linked("Vai alla Sessione Live", "#live", "secondary"));
        return;
      }
      await masterWorkspace(host, user);
    } else await liveWorkspace(host);
  } catch (error) {
    if (turn !== rendering || view !== key) return;
    online = false;
    syncPlayerEntries([]);
    const description = el("p", "ops-response", error.message);
    panel.replaceChildren(description, control("Riprova", "secondary", connectSession));
    if (isHostedCampaign()) {
      const login = linked("Accedi tramite Cloudflare", apiPath + "me", "secondary");
      login.target = "_blank";
      login.rel = "noopener noreferrer";
      panel.append(login, el("p", "source-note", "Dopo l’accesso chiudi la scheda di autenticazione e seleziona Riprova."));
    }
  }
}

function isHostedCampaign() {
  return location.protocol === "https:" && location.hostname === "sites.smartlabdesign.it";
}

function onSessionRoute() {
  ++rendering;
  clearInterval(poll);
  currentAudio?.pause();
  currentAudio = null;
  currentMedia = null;
  if (!apiPages.has(view)) return;
  const host = $("#" + view + "-workspace");
  if (!isHostedCampaign() && !online) {
    host.replaceChildren(el("p", "status-panel", "Area riservata. Per collegare questa anteprima serve un servizio autenticato."));
    if (location.protocol !== "file:") host.append(control("Collega il servizio", "secondary", connectSession));
    return;
  }
  connectSession();
}

window.addEventListener("hashchange", onSessionRoute);
onSessionRoute();
