"use strict";

// Dati del kit v0.1.0, verificati contro il dossier. Le coordinate nulle restano tali.
const atlasData = {
  "places": [
    {
      "id": "faerun",
      "label": "Faerûn",
      "kind": "continent",
      "parentId": null,
      "candidateFrameId": "surface.faerun",
      "editorialSources": [
        "FRCS01",
        "PGF04"
      ],
      "dossierPages": [
        2
      ],
      "campaignEvidence": "setting",
      "position": null,
      "note": "Ambientazione della campagna."
    },
    {
      "id": "icewind-dale",
      "label": "Icewind Dale",
      "kind": "region",
      "parentId": "faerun",
      "candidateFrameId": "surface.icewind-dale",
      "editorialSources": [
        "FRCS01",
        "NORTH96"
      ],
      "dossierPages": [
        2,
        3
      ],
      "campaignEvidence": "regional_activity",
      "position": null,
      "note": "Fra Sea of Moving Ice e Reghed Glacier secondo FRCS01. Attività del gruppo documentata a scala regionale."
    },
    {
      "id": "ten-towns",
      "label": "Ten-Towns",
      "kind": "settlement_group",
      "parentId": "icewind-dale",
      "candidateFrameId": "surface.icewind-dale",
      "editorialSources": [
        "FRCS01",
        "NORTH96"
      ],
      "dossierPages": [
        2,
        3
      ],
      "campaignEvidence": "regional_activity",
      "position": null,
      "note": "Insediamenti attorno a tre laghi. La rete di Kaleb non attesta le singole visite."
    },
    {
      "id": "targos",
      "label": "Targos",
      "kind": "settlement",
      "parentId": "ten-towns",
      "candidateFrameId": "surface.icewind-dale",
      "editorialSources": [
        "NORTH96"
      ],
      "dossierPages": [
        5
      ],
      "campaignEvidence": "mentioned",
      "position": null,
      "note": "Sul Maer Dualdon nella fonte 2e. Naerth è citato nella pista. Visita e partenza da Targos non attestate."
    },
    {
      "id": "calimshan",
      "label": "Calimshan",
      "kind": "region",
      "parentId": "faerun",
      "candidateFrameId": "surface.calimshan",
      "editorialSources": [
        "FRCS01"
      ],
      "dossierPages": [
        2
      ],
      "campaignEvidence": "setting",
      "position": null,
      "note": "Regione sulla costa settentrionale dello Shining Sea. Nessun itinerario regionale documentato."
    },
    {
      "id": "calimport",
      "label": "Calimport",
      "kind": "city",
      "parentId": "calimshan",
      "candidateFrameId": "city.calimport",
      "editorialSources": [
        "FRCS01",
        "CAL98"
      ],
      "dossierPages": [
        2,
        3,
        5,
        8
      ],
      "campaignEvidence": "attested_visit",
      "position": null,
      "note": "Arrivo della compagnia via portale alla scala della città. Origini di Kaleb."
    },
    {
      "id": "underdark",
      "label": "Underdark",
      "kind": "subsurface",
      "parentId": null,
      "candidateFrameId": "underdark.faerun",
      "editorialSources": [
        "UND03"
      ],
      "dossierPages": [
        2,
        3
      ],
      "campaignEvidence": "regional_activity",
      "position": null,
      "note": "Origine della storia comune. Sito, accesso e profondità della campagna ignoti."
    },
    {
      "id": "bazar-calimport",
      "label": "Bazar di Calimport",
      "kind": "campaign_location",
      "parentId": "calimport",
      "candidateFrameId": "city.calimport",
      "editorialSources": [],
      "dossierPages": [
        5
      ],
      "campaignEvidence": "attested_visit",
      "position": null,
      "note": "Luogo dell’agguato. Quartiere e identificazione puntuale ignoti."
    },
    {
      "id": "villa",
      "label": "Villa",
      "kind": "campaign_location",
      "parentId": null,
      "candidateFrameId": null,
      "editorialSources": [],
      "dossierPages": [
        6
      ],
      "campaignEvidence": "attested_visit",
      "position": null,
      "note": "Luogo dell’infiltrazione. Località ignota."
    },
    {
      "id": "sotterranei-villa",
      "label": "Sotterranei della villa",
      "kind": "campaign_location",
      "parentId": "villa",
      "candidateFrameId": null,
      "editorialSources": [],
      "dossierPages": [
        6
      ],
      "campaignEvidence": "attested_visit",
      "position": null,
      "note": "Episodio con Otavein. Pianta e posizione ignote."
    }
  ],
  "events": [
    {
      "id": "antefatto-kaleb",
      "title": "Il passato di Kaleb",
      "dossierPages": [
        2,
        3,
        8
      ],
      "kind": "backstory",
      "origin": null,
      "destination": null,
      "placeIds": [
        "calimport",
        "underdark"
      ],
      "geometry": null,
      "rendering": "card",
      "note": "Kaleb proviene da Calimport e viene condotto nelle profondità. L’antefatto riguarda Kaleb."
    },
    {
      "id": "underdark",
      "title": "La formazione della compagnia",
      "dossierPages": [
        2,
        3
      ],
      "kind": "chapter",
      "origin": null,
      "destination": null,
      "placeIds": [
        "underdark"
      ],
      "geometry": null,
      "rendering": "card",
      "note": "Il gruppo si forma nelle profondità. Luogo esatto e profondità ignoti."
    },
    {
      "id": "nord",
      "title": "Il Nord e le Ten-Towns",
      "dossierPages": [
        2,
        3
      ],
      "kind": "chapter",
      "origin": "underdark",
      "destination": "icewind-dale",
      "placeIds": [
        "icewind-dale",
        "ten-towns"
      ],
      "geometry": null,
      "rendering": "card",
      "note": "Il dossier descrive l’arrivo nel Nord e le attività regionali. Accesso e tragitto ignoti."
    },
    {
      "id": "cyric",
      "title": "La prova di Cyric",
      "dossierPages": [
        4
      ],
      "kind": "chapter",
      "origin": null,
      "destination": null,
      "placeIds": [],
      "geometry": null,
      "rendering": "card",
      "note": "La posizione dello scontro non è attestata."
    },
    {
      "id": "portale",
      "title": "Il passaggio via portale",
      "dossierPages": [
        5
      ],
      "kind": "magical_transition",
      "origin": null,
      "destination": "calimport",
      "placeIds": [
        "calimport"
      ],
      "geometry": null,
      "rendering": "crossfade",
      "note": "Meta nota alla scala della città. Soglie ignote. Targos compare nella pista attraverso Naerth."
    },
    {
      "id": "calimport",
      "title": "L’arrivo a Calimport",
      "dossierPages": [
        5
      ],
      "kind": "chapter",
      "origin": null,
      "destination": "calimport",
      "placeIds": [
        "calimport"
      ],
      "geometry": null,
      "rendering": "card",
      "note": "La compagnia arriva a Calimport."
    },
    {
      "id": "agguato",
      "title": "L’agguato nel bazar",
      "dossierPages": [
        5
      ],
      "kind": "chapter",
      "origin": null,
      "destination": null,
      "placeIds": [
        "bazar-calimport"
      ],
      "geometry": null,
      "rendering": "card",
      "note": "L’episodio avviene in un bazar non localizzato puntualmente."
    },
    {
      "id": "villa",
      "title": "La villa e i sotterranei",
      "dossierPages": [
        6
      ],
      "kind": "chapter",
      "origin": null,
      "destination": null,
      "placeIds": [
        "villa",
        "sotterranei-villa"
      ],
      "geometry": null,
      "rendering": "card",
      "note": "L’infiltrazione e l’episodio sotterraneo non hanno collocazione cartografica."
    }
  ],
  "frames": [
    {
      "id": "surface.faerun",
      "status": "pending",
      "candidateParentFrameId": null,
      "candidateSourceIds": [
        "FRCS01"
      ],
      "sourceId": null,
      "sourceSheet": null,
      "masterSha256": null,
      "originalSizePx": null,
      "dimensionsPx": null,
      "cropPx": null,
      "orientation": null,
      "scanTransform": null,
      "sourceScale": null,
      "gameDateDR": null,
      "rightsEvidence": null,
      "transformToParent": null,
      "acceptedDomain": null,
      "controlPoints": [],
      "checkPoints": [],
      "quality": null
    },
    {
      "id": "surface.icewind-dale",
      "status": "pending",
      "candidateParentFrameId": "surface.faerun",
      "candidateSourceIds": [
        "FRCS01",
        "NORTH96"
      ],
      "sourceId": null,
      "sourceSheet": null,
      "masterSha256": null,
      "originalSizePx": null,
      "dimensionsPx": null,
      "cropPx": null,
      "orientation": null,
      "scanTransform": null,
      "sourceScale": null,
      "gameDateDR": null,
      "rightsEvidence": null,
      "transformToParent": null,
      "acceptedDomain": null,
      "controlPoints": [],
      "checkPoints": [],
      "quality": null
    },
    {
      "id": "surface.calimshan",
      "status": "pending",
      "candidateParentFrameId": "surface.faerun",
      "candidateSourceIds": [
        "FRCS01",
        "ESS98"
      ],
      "sourceId": null,
      "sourceSheet": null,
      "masterSha256": null,
      "originalSizePx": null,
      "dimensionsPx": null,
      "cropPx": null,
      "orientation": null,
      "scanTransform": null,
      "sourceScale": null,
      "gameDateDR": null,
      "rightsEvidence": null,
      "transformToParent": null,
      "acceptedDomain": null,
      "controlPoints": [],
      "checkPoints": [],
      "quality": null
    },
    {
      "id": "city.calimport",
      "status": "pending",
      "candidateParentFrameId": null,
      "candidateSourceIds": [
        "CAL98",
        "FRCS01"
      ],
      "sourceId": null,
      "sourceSheet": null,
      "masterSha256": null,
      "originalSizePx": null,
      "dimensionsPx": null,
      "cropPx": null,
      "orientation": null,
      "scanTransform": null,
      "sourceScale": null,
      "gameDateDR": null,
      "rightsEvidence": null,
      "transformToParent": null,
      "acceptedDomain": null,
      "controlPoints": [],
      "checkPoints": [],
      "quality": null
    },
    {
      "id": "city.targos",
      "status": "pending",
      "candidateParentFrameId": null,
      "candidateSourceIds": [
        "NORTH96"
      ],
      "sourceId": null,
      "sourceSheet": null,
      "masterSha256": null,
      "originalSizePx": null,
      "dimensionsPx": null,
      "cropPx": null,
      "orientation": null,
      "scanTransform": null,
      "sourceScale": null,
      "gameDateDR": null,
      "rightsEvidence": null,
      "transformToParent": null,
      "acceptedDomain": null,
      "controlPoints": [],
      "checkPoints": [],
      "quality": null
    },
    {
      "id": "underdark.faerun",
      "status": "pending",
      "candidateParentFrameId": null,
      "candidateSourceIds": [
        "UND03"
      ],
      "sourceId": null,
      "sourceSheet": null,
      "masterSha256": null,
      "originalSizePx": null,
      "dimensionsPx": null,
      "cropPx": null,
      "orientation": null,
      "scanTransform": null,
      "sourceScale": null,
      "gameDateDR": null,
      "rightsEvidence": null,
      "transformToParent": null,
      "acceptedDomain": null,
      "controlPoints": [],
      "checkPoints": [],
      "quality": null
    }
  ],
  "markers": [
    {
      "id": "city",
      "label": "Città",
      "files": {
        "idle": "city-idle.svg",
        "hover": "city-hover.svg",
        "selected": "city-selected.svg",
        "undiscovered": "city-undiscovered.svg",
        "completed": "city-completed.svg"
      }
    },
    {
      "id": "village",
      "label": "Villaggio",
      "files": {
        "idle": "village-idle.svg",
        "hover": "village-hover.svg",
        "selected": "village-selected.svg",
        "undiscovered": "village-undiscovered.svg",
        "completed": "village-completed.svg"
      }
    },
    {
      "id": "dungeon",
      "label": "Dungeon",
      "files": {
        "idle": "dungeon-idle.svg",
        "hover": "dungeon-hover.svg",
        "selected": "dungeon-selected.svg",
        "undiscovered": "dungeon-undiscovered.svg",
        "completed": "dungeon-completed.svg"
      }
    },
    {
      "id": "battle",
      "label": "Battaglia",
      "files": {
        "idle": "battle-idle.svg",
        "hover": "battle-hover.svg",
        "selected": "battle-selected.svg",
        "undiscovered": "battle-undiscovered.svg",
        "completed": "battle-completed.svg"
      }
    },
    {
      "id": "quest",
      "label": "Missione",
      "files": {
        "idle": "quest-idle.svg",
        "hover": "quest-hover.svg",
        "selected": "quest-selected.svg",
        "undiscovered": "quest-undiscovered.svg",
        "completed": "quest-completed.svg"
      }
    },
    {
      "id": "npc",
      "label": "PNG",
      "files": {
        "idle": "npc-idle.svg",
        "hover": "npc-hover.svg",
        "selected": "npc-selected.svg",
        "undiscovered": "npc-undiscovered.svg",
        "completed": "npc-completed.svg"
      }
    },
    {
      "id": "portal",
      "label": "Portale",
      "files": {
        "idle": "portal-idle.svg",
        "hover": "portal-hover.svg",
        "selected": "portal-selected.svg",
        "undiscovered": "portal-undiscovered.svg",
        "completed": "portal-completed.svg"
      }
    },
    {
      "id": "artifact",
      "label": "Artefatto",
      "files": {
        "idle": "artifact-idle.svg",
        "hover": "artifact-hover.svg",
        "selected": "artifact-selected.svg",
        "undiscovered": "artifact-undiscovered.svg",
        "completed": "artifact-completed.svg"
      }
    },
    {
      "id": "threat",
      "label": "Minaccia",
      "files": {
        "idle": "threat-idle.svg",
        "hover": "threat-hover.svg",
        "selected": "threat-selected.svg",
        "undiscovered": "threat-undiscovered.svg",
        "completed": "threat-completed.svg"
      }
    },
    {
      "id": "chronicle",
      "label": "Cronaca",
      "files": {
        "idle": "chronicle-idle.svg",
        "hover": "chronicle-hover.svg",
        "selected": "chronicle-selected.svg",
        "undiscovered": "chronicle-undiscovered.svg",
        "completed": "chronicle-completed.svg"
      }
    },
    {
      "id": "achievement",
      "label": "Impresa",
      "files": {
        "idle": "achievement-idle.svg",
        "hover": "achievement-hover.svg",
        "selected": "achievement-selected.svg",
        "undiscovered": "achievement-undiscovered.svg",
        "completed": "achievement-completed.svg"
      }
    },
    {
      "id": "secret",
      "label": "Segreto",
      "files": {
        "idle": "secret-idle.svg",
        "hover": "secret-hover.svg",
        "selected": "secret-selected.svg",
        "undiscovered": "secret-undiscovered.svg",
        "completed": "secret-completed.svg"
      }
    }
  ],
  "anchor": [
    0.5,
    0.921875
  ],
  "sources": [
    {
      "id": "FRCS01",
      "title": "Forgotten Realms Campaign Setting",
      "publisher": "Wizards of the Coast",
      "year": 2001,
      "edition": "D&D 3.0",
      "locator": "Geography, pp. 155–156 e 176. Poster da acquisire.",
      "evidence": "testo primario per estratto e descrizione editoriale del poster",
      "url": "https://books.google.com/books?id=6SCnSQAACAAJ"
    },
    {
      "id": "PGF04",
      "title": "Player’s Guide to Faerûn",
      "publisher": "Wizards of the Coast",
      "year": 2004,
      "edition": "D&D 3.5",
      "locator": "Regions",
      "evidence": "testo primario per estratto",
      "url": "https://books.google.com/books?id=YfIHAAAACAAJ"
    },
    {
      "id": "UND03",
      "title": "Underdark",
      "publisher": "Wizards of the Coast",
      "year": 2003,
      "edition": "D&D 3.5",
      "locator": "Colophon e Geography, pp. 124–125",
      "evidence": "colophon, testo e legenda delle tavole, senza registrazione",
      "url": "https://housegriffon.com/RPG/Games/DnD/dd3.x/ForgottenRealms/Underdark.pdf#page=125"
    },
    {
      "id": "NORTH96",
      "title": "The North: Guide to the Savage Frontier",
      "publisher": "TSR",
      "year": 1996,
      "edition": "AD&D 2e",
      "locator": "The Wilderness, Icewind Dale. Cities & Civilization, The Ten Towns",
      "evidence": "testo primario per estratto e tavola indicizzata, da verificare rispetto a FRCS01",
      "url": "https://housegriffon.com/RPG/Games/DnD/add2/ForgottenRealms/The%20North%20-%20Guide%20to%20the%20Savage%20Frontier.pdf#page=238"
    },
    {
      "id": "ESS98",
      "title": "Empires of the Shining Sea",
      "publisher": "TSR",
      "year": 1998,
      "edition": "AD&D 2e",
      "locator": "TSR 9561, acquisire le carte allegate",
      "evidence": "frontespizio e riscontro bibliografico in CAL98",
      "url": "https://www.scribd.com/document/538312170/Forgotten-Realms-Empires-of-the-Shining-Sea"
    },
    {
      "id": "CAL98",
      "title": "Calimport",
      "publisher": "TSR",
      "year": 1998,
      "edition": "AD&D 2e",
      "locator": "TSR 9589, tavole urbane e legenda",
      "evidence": "descrizione editoriale e riscontro della carta Taorahl Drudach",
      "url": "https://files.spawningpool.net/docs/Vault2.0.-.TTRPG-Gamebooks/Dungeons%20%26%20Dragons%20%5Bmulti%5D/AD%26D%202nd%20Edition/Forgotten%20Realms/Calimport.pdf#page=98"
    },
    {
      "id": "RIME20",
      "title": "Icewind Dale: Rime of the Frostmaiden",
      "publisher": "Wizards of the Coast",
      "year": 2020,
      "edition": "D&D 5e",
      "locator": "Indice ufficiale",
      "evidence": "fonte fuori edizione",
      "url": "https://www.dndbeyond.com/sources/dnd/idrotf"
    },
    {
      "id": "DOSSIER",
      "title": "I sei Campioni. La minaccia del Dio Incatenato",
      "year": 2026,
      "edition": "Campagna D&D 3.5",
      "locator": "PDF locale, dicembre 2026, 13 pp.",
      "evidence": "dossier originale confrontato con la copia Creative Handoff",
      "sha256": "0ada4fc78348a9acf4a48b8217264d5d547a3ef62a52d01b0c6af1cb8be26c14"
    }
  ],
  "markerStates": {
    "idle": "Normale",
    "hover": "Passaggio",
    "selected": "Selezionato",
    "undiscovered": "Da scoprire",
    "completed": "Completato"
  }
};
