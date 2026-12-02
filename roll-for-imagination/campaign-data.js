"use strict";

// Trascrizione editoriale del dossier narrativo e visivo, pp. 2–13.
// Le voci rappresentano soltanto informazioni già emerse nella campagna.
const campaign = {
  chapters: [
    { id: "dalle-profondita", title: "Dalle profondità", place: "Underdark", image: "underdark", alt: "Caverna dell’Underdark con un sentiero sospeso sul baratro", pages: "2–3",
      beats: [
        ["La scomparsa di Kaleb", "Rapito a Calimport e condotto nell’Underdark, Kaleb viene dato per morto dalla Lama Silente. Sopravvive e prosegue sotto il nome di Desmond Al Ramal."],
        ["La compagnia prende forma", "Desmond viaggia con J, Aramil, Cagliostro, Turok e Durnim. Insieme attraversano il sottosuolo e raggiungono il Nord."]
      ], note: "Il dossier non ricostruisce le singole sessioni delle profondità né l’arrivo degli altri cinque." },
    { id: "terre-del-gelo", title: "Le terre del gelo", place: "Icewind Dale · Ten-Towns", image: "icewind", alt: "Valle di Icewind Dale sotto la neve con un insediamento in lontananza", pages: "2–3",
      beats: [
        ["La Trama Perpetua", "Nelle Dieci Città la compagnia commerciale e di trasporto fondata da Kaleb raggiunge sedici carri. Fra i suoi uomini figurano anche licantropi."],
        ["Il disegno delle divinità", "Nel corso delle avventure emerge che Shar, Mask, Eilistraee, Ilmater, Grumbar e Auril preparano i sei a una guerra futura. Ogni Campione conserva la propria identità."]
      ], note: "La cronologia delle singole sessioni nel Nord è incompleta." },
    { id: "prova-di-cyric", title: "La prova di Cyric", place: "", image: "cyric", alt: "Pietra spezzata e cenere sotto un fascio di luce, evocazione della prova", pages: "4",
      beats: [
        ["Il tentativo di corruzione", "Un Vendicatore di Cyric cerca di attirare i sei dalla propria parte. Durante lo scontro Kaleb interviene per salvare Aramil, indispensabile per continuare a colpire il Vendicatore."],
        ["Tre caduti, una vittoria", "Kaleb, Cagliostro e Turok muoiono. La compagnia sconfigge il Vendicatore e Ilmater riporta in vita i tre caduti. Le rispettive divinità riconoscono i sei come Campioni destinati ad affrontare Tharizdun."]
      ], note: "Il luogo preciso e le singole azioni di J e Durnim nello scontro non sono documentati." },
    { id: "ombre-di-calimport", title: "Le ombre di Calimport", place: "Calimport · Calimshan", image: "calimport", alt: "La compagnia riunita a Calimport, illustrazione del dossier", pages: "5",
      beats: [
        ["Attraverso il portale", "Una pista che coinvolge Saira, Naerth di Targos e Zharem Al-Sinth porta i sei a Calimport. Qui i compagni scoprono che Desmond Al Ramal è Kaleb Mano Silente."],
        ["L’agguato e i traffici", "La Lama della Vipera attacca la compagnia nel bazar. Kaleb viene avvelenato e Vashti Nyx lo salva. Vashti rivela ai sei di avere l’aiuto di un potente drow e ne tace il nome."],
        ["I combattimenti in città", "J uccide un mago duergar. Cagliostro evoca colonne di fuoco e Durnim lancia palle di fuoco di ghiaccio. Emerge inoltre un presunto traffico di Zsass verso i Velizar’s Sons."]
      ], note: "Il rapporto esatto fra i singoli combattimenti e l’agguato resta incerto." },
    { id: "segreti-sotto-la-villa", title: "Segreti sotto la villa", place: "Resoconto del 21 novembre 2026", image: "villa", alt: "Illustrazione evocativa di un passaggio sotterraneo in pietra", pages: "6",
      beats: [
        ["La rivelazione", "Un paladino di Lathander rivela che Marovan Tesk è Lordamash. La natura precisa dell’identità e il suo collegamento con le altre piste restano da accertare."],
        ["Il salvataggio", "I sei si infiltrano nella villa e recuperano la bambina. Nei sotterranei, Otavein e la sua armata lasciano passare la compagnia."],
        ["Ser Aldric", "Ser Aldric rimane una questione da affrontare. Il dossier non conferma l’esito di uno scontro successivo."]
      ], note: "Il nome della bambina e la ragione della prigionia non sono riportati." }
  ],
  heroes: {
    j: { page: 11, height: "Circa 182 cm", profile: "Capelli scuri, barba corta, orecchie appuntite, cuoio e mantello scuro. La sua specialità è la furtività.", milestones: [
      [0, "Attraversa l’Underdark con i compagni."], [2, "Supera la prova collettiva e viene riconosciuto da Mask."], [3, "Uccide un mago duergar a Calimport."], [4, "Prosegue con la compagnia nelle indagini sulla villa."]
    ] },
    aramil: { page: 9, height: "165–170 cm", profile: "Pelle grigio scura, capelli neri con ciocca bianca e lineamenti elfici. Indossa armatura nera e mantello viola.", milestones: [
      [0, "Attraversa le profondità e raggiunge il Nord."], [2, "Kaleb si sacrifica per salvarlo. Aramil viene riconosciuto da Eilistraee."], [3, "Raggiunge Calimport con la compagnia."], [4, "Prosegue con i compagni nelle indagini successive."]
    ] },
    kaleb: { page: 8, height: "182 cm", profile: "Carnagione scura, trecce nere, barba, fisico atletico e vesti avorio e viola. Allineamento Neutrale Buono.", milestones: [
      [0, "Rapito e creduto morto dalla Lama Silente, viaggia come Desmond Al Ramal."], [1, "Fonda la sua rete commerciale e di trasporto nelle Dieci Città."], [2, "Muore salvando Aramil, risorge grazie a Ilmater e diviene Campione di Shar, Trama Perpetua."], [3, "Rivela la propria identità e viene salvato da Vashti Nyx dopo l’avvelenamento."]
    ] },
    cagliostro: { page: 7, height: "Circa 182 cm", profile: "Capelli castani lunghi, barba, armatura e vesti avorio e rosso. Porta il simbolo delle mani legate.", milestones: [
      [0, "Attraversa l’Underdark e raggiunge il Nord."], [2, "Cade contro il Vendicatore. Ilmater lo riporta in vita insieme a Kaleb e Turok."], [3, "Evoca colonne di fuoco durante i combattimenti a Calimport."]
    ] },
    turok: { page: 12, height: "Circa 145 cm", profile: "Capelli e barba rossi intrecciati, spalle larghe e corporatura molto massiccia. Porta un mantello rosso bruno.", milestones: [
      [0, "Viaggia con i compagni dalle profondità fino al Nord."], [2, "Cade contro il Vendicatore, risorge per intervento di Ilmater e viene riconosciuto da Grumbar."], [3, "Prosegue la missione comune a Calimport."], [4, "Prende parte alle indagini successive con la compagnia."]
    ] },
    durnim: { page: 10, height: "Circa 145 cm", profile: "Pelle grigia, cresta, barba bianca intrecciata e corporatura massiccia. Indossa vesti blu-viola.", milestones: [
      [0, "Attraversa le profondità e raggiunge il Nord con la compagnia."], [2, "Supera la prova di Cyric ed è riconosciuto da Auril."], [3, "Lancia palle di fuoco di ghiaccio nei combattimenti a Calimport."], [4, "Prosegue le indagini insieme ai compagni."]
    ] }
  },
  quests: [
    { title: "Fronteggiare Tharizdun", type: "Mandato", chapter: 2, copy: "Le divinità preparano i Campioni ad affrontare il Dio Incatenato, i suoi generali e le sue orde." },
    { title: "I traffici di Zsass", type: "Pista aperta", chapter: 3, copy: "Zsass venderebbe ai Velizar’s Sons schiavi provenienti dal Nord, sangue con proprietà magiche e mostri. Scopo e legame con la minaccia principale restano da chiarire." },
    { title: "L’alleato drow", type: "Pista aperta", chapter: 3, copy: "Vashti riferisce che un potente drow aiuta i sei. La sua identità resta sconosciuta alla compagnia." },
    { title: "Marovan Tesk e Lordamash", type: "Pista aperta", chapter: 4, copy: "L’identità è stata rivelata. Il suo significato e i collegamenti con le altre vicende restano da chiarire." },
    { title: "Ser Aldric", type: "Pista aperta", chapter: 4, copy: "Rimane una questione da affrontare dopo il passaggio nei sotterranei della villa." },
    { title: "Sconfiggere il Vendicatore", type: "Conclusa", chapter: 2, copy: "La compagnia sconfigge il Vendicatore di Cyric. Ilmater riporta in vita i tre caduti." },
    { title: "Recuperare la bambina", type: "Conclusa", chapter: 4, copy: "La compagnia si infiltra nella villa e la porta in salvo." }
  ],
  codex: [
    { id: "mask", title: "Mask", type: "Divinità", copy: "Patrono di J.", hero: "j" },
    { id: "eilistraee", title: "Eilistraee", type: "Divinità", copy: "Patrona di Aramil.", hero: "aramil" },
    { id: "shar", title: "Shar", type: "Divinità", copy: "Patrona di Kaleb Mano Silente.", hero: "kaleb" },
    { id: "ilmater", title: "Ilmater", type: "Divinità", copy: "Patrono di Cagliostro. Riporta in vita Kaleb, Cagliostro e Turok dopo la prova.", hero: "cagliostro", chapter: 2 },
    { id: "grumbar", title: "Grumbar", type: "Divinità", copy: "Patrono di Turok.", hero: "turok" },
    { id: "auril", title: "Auril", type: "Divinità", copy: "Patrona di Durnim.", hero: "durnim" },
    { id: "cyric", title: "Cyric", type: "Divinità", copy: "Dio della follia e dell’inganno. Il suo Vendicatore tenta di corrompere i Campioni.", chapter: 2, related: ["vendicatore"] },
    { id: "lathander", title: "Lathander", type: "Divinità", copy: "Un suo paladino rivela alla compagnia l’identità di Marovan Tesk.", chapter: 4, related: ["marovan"] },
    { id: "tharizdun", title: "Tharizdun", type: "Antagonisti", copy: "Il Dio Incatenato. Le divinità preparano i sei ad affrontare lui, i suoi generali e le sue orde.", chapter: 2 },
    { id: "vendicatore", title: "Vendicatore di Cyric", type: "Antagonisti", copy: "Tenta di corrompere la compagnia e viene sconfitto nello scontro.", chapter: 2, related: ["cyric"] },
    { id: "vashti", title: "Vashti Nyx", type: "Alleati", copy: "Mentore di Kaleb nella Lama Silente. Lo salva dall’avvelenamento a Calimport.", hero: "kaleb", chapter: 3, related: ["lama-silente", "drow"] },
    { id: "drow", title: "Alleato drow", type: "Alleati", copy: "Vashti attribuisce a questo potente drow un aiuto prestato nell’ombra. La sua identità resta sconosciuta.", chapter: 3, related: ["vashti"] },
    { id: "saira", title: "Saira", type: "NPC", copy: "Figura nella pista che conduce la compagnia al portale per Calimport.", chapter: 3, related: ["naerth", "zharem"] },
    { id: "naerth", title: "Naerth di Targos", type: "NPC", copy: "Coinvolto nella pista seguita dai sei verso Calimport.", chapter: 3, related: ["saira", "zharem"] },
    { id: "zharem", title: "Zharem Al-Sinth", type: "NPC", copy: "Mercante coinvolto nella pista del portale.", chapter: 3, related: ["saira", "naerth"] },
    { id: "zsass", title: "Zsass", type: "NPC", copy: "Presunto venditore di schiavi, sangue magico e mostri ai Velizar’s Sons.", chapter: 3, related: ["velizar"] },
    { id: "marovan", title: "Marovan Tesk", type: "NPC", copy: "Identificato come Lordamash da un paladino di Lathander.", chapter: 4, related: ["lathander"] },
    { id: "otavein", title: "Otavein", type: "NPC", copy: "Incontra i sei nei sotterranei della villa con la propria armata e li lascia passare.", chapter: 4 },
    { id: "aldric", title: "Ser Aldric", type: "NPC", copy: "Questione rimasta aperta dopo gli eventi nei sotterranei della villa.", chapter: 4 },
    { id: "vecna", title: "Vecna", type: "NPC", copy: "Compare nel quadro della campagna. Il suo ruolo conclusivo resta incerto." },
    { id: "pazuzu", title: "Pazuzu", type: "NPC", copy: "Compare nel quadro della campagna. Il suo ruolo conclusivo resta incerto." },
    { id: "lama-silente", title: "Lama Silente", type: "Fazioni", copy: "Confraternita di Calimport alla quale appartiene Kaleb. Lo registra tra i caduti dopo il rapimento.", chapter: 0, related: ["vashti"] },
    { id: "lama-vipera", title: "Lama della Vipera", type: "Fazioni", copy: "Organizzazione di assassini che tende l’agguato alla compagnia nel bazar.", chapter: 3 },
    { id: "velizar", title: "Velizar’s Sons", type: "Fazioni", copy: "Presunto acquirente dei traffici di Zsass.", chapter: 3, related: ["zsass"] },
    { id: "trama-perpetua", title: "Trama Perpetua", type: "Fazioni", copy: "Compagnia commerciale e di trasporto fondata da Kaleb nelle Dieci Città. Arriva a contare sedici carri.", hero: "kaleb", chapter: 1 }
  ]
};

const atlasEditorial = {
  faerun: {level:"continent", chapters:[]},
  "icewind-dale": {level:"region", chapters:[1], scene:"icewind"},
  "ten-towns": {level:"region", chapters:[1], scene:"icewind", codex:["trama-perpetua"]},
  targos: {level:"city", chapters:[], codex:["naerth"]},
  calimshan: {level:"region", chapters:[]},
  calimport: {level:"city", chapters:[3], scene:"calimport", codex:["vashti","lama-silente","lama-vipera"]},
  underdark: {level:"depth", chapters:[0], scene:"underdark"},
  "bazar-calimport": {level:"site", chapters:[3], codex:["lama-vipera"]},
  villa: {level:"site", chapters:[4], scene:"villa", quests:["bambina"]},
  "sotterranei-villa": {level:"scene", chapters:[4], scene:"villa", codex:["otavein","aldric"], quests:["aldric"]}
};
campaign.locations = atlasData.places.map(place => {
  const details = atlasEditorial[place.id];
  return {...place, ...details, title:place.label, copy:place.note, image:details.scene, chapter:details.chapters[0]};
});
campaign.codex.push(...campaign.locations.map(location => ({
  ...location, type: "Luoghi", location: location.id
})));
campaign.codex.push({id:"licantropi", title:"Licantropi", type:"Creature", copy:"Alcuni fanno parte degli uomini della rete commerciale di Kaleb.", chapter:1, related:["trama-perpetua"]});
campaign.quests.forEach((entry, index) => {
  entry.id = ["tharizdun", "traffici", "alleato", "lordamash", "aldric", "vendicatore", "bambina"][index];
  entry.type = ["Lungo termine", "Ipotesi", "Indizi", "Questioni irrisolte", "Attive", "Completate", "Completate"][index];
});
campaign.legends = [
  { title:"Il sacrificio di Kaleb", chapter:2, copy:"Per dare alla compagnia la possibilità di vincere, Kaleb interviene in difesa di Aramil e perde la vita.", heroes:["kaleb","aramil"] },
  { title:"La vittoria contro il Vendicatore", chapter:2, copy:"La compagnia sconfigge il Vendicatore di Cyric dopo aver perso tre Campioni nello scontro.", heroes:["j","aramil","kaleb","cagliostro","turok","durnim"] },
  { title:"Il ritorno dei tre Campioni", chapter:2, copy:"Ilmater riporta in vita Kaleb, Cagliostro e Turok. Le divinità riconoscono i sei come propri Campioni.", heroes:["kaleb","cagliostro","turok"] },
  { title:"Il salvataggio nella villa", chapter:4, copy:"I sei si infiltrano nella villa e recuperano la bambina.", heroes:["j","aramil","kaleb","cagliostro","turok","durnim"] }
];
