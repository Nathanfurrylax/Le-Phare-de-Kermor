// Gestion de l'état de la partie, des préférences et de la persistance localStorage

const SAVE_KEY = 'kermor_save_v1';
const PREFS_KEY = 'kermor_prefs_v1';
const ARCHIVE_KEY = 'kermor_archive_v1';

export const DEFAULT_PREFS = {
  audioEnabled: true,
  textSpeed: 'normal', // 'slow' | 'normal' | 'instant'
  motionEnabled: true,
};

export function createInitialState() {
  return {
    version: 1,
    currentScene: 'quai_arrivee',
    startedAt: new Date().toISOString(),
    savedAt: null,
    timeMinutes: 21 * 60 + 40, // 21 h 40
    visitedScenes: ['quai_arrivee'],
    items: ['carte_postale'],
    clues: ['message_tanguy'],
    inspectedHotspots: [],
    flags: {},
    trust: {
      margot: 50,
      kern: 45,
      nolan: 35,
      tanguy: 60,
    },
    history: [
      {
        time: '21 h 40',
        location: 'Quai de Kermor',
        text: 'Arrivée sous la pluie avec la carte postale de Tanguy Morvan.',
      },
    ],
    endingId: null,
    progressPct: 4,
  };
}

let currentState = createInitialState();
let currentPrefs = loadPrefs();
let unlockedEndings = loadArchive();

function safeRead(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function safeRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Stockage indisponible
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function formatClock(totalMinutes) {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')} h ${String(m).padStart(2, '0')}`;
}

export function formatSavedTimestamp(isoString) {
  if (!isoString) return 'aucune';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'inconnue';
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const mo = String(date.getMonth() + 1).padStart(2, '0');
  return `${d}/${mo} à ${h} h ${m}`;
}

function loadPrefs() {
  const saved = safeRead(PREFS_KEY);
  if (!saved || typeof saved !== 'object') {
    return { ...DEFAULT_PREFS };
  }
  return {
    audioEnabled: typeof saved.audioEnabled === 'boolean' ? saved.audioEnabled : DEFAULT_PREFS.audioEnabled,
    textSpeed: ['slow', 'normal', 'instant'].includes(saved.textSpeed) ? saved.textSpeed : DEFAULT_PREFS.textSpeed,
    motionEnabled: typeof saved.motionEnabled === 'boolean' ? saved.motionEnabled : DEFAULT_PREFS.motionEnabled,
  };
}

function loadArchive() {
  const saved = safeRead(ARCHIVE_KEY);
  if (!Array.isArray(saved)) return [];
  return saved.filter((entry) => typeof entry === 'string');
}

export function getState() {
  return currentState;
}

export function getPrefs() {
  return currentPrefs;
}

export function updatePrefs(patch) {
  currentPrefs = { ...currentPrefs, ...patch };
  safeWrite(PREFS_KEY, currentPrefs);
  return currentPrefs;
}

export function hasSavedGame() {
  const saved = safeRead(SAVE_KEY);
  return Boolean(saved && typeof saved === 'object' && typeof saved.currentScene === 'string');
}

export function getSavedSummary() {
  const saved = safeRead(SAVE_KEY);
  if (!saved || typeof saved !== 'object' || typeof saved.currentScene !== 'string') {
    return null;
  }
  return {
    currentScene: saved.currentScene,
    savedAt: saved.savedAt || null,
    timeMinutes: typeof saved.timeMinutes === 'number' ? saved.timeMinutes : 21 * 60 + 40,
    cluesCount: Array.isArray(saved.clues) ? saved.clues.length : 0,
    itemsCount: Array.isArray(saved.items) ? saved.items.length : 0,
    progressPct: typeof saved.progressPct === 'number' ? saved.progressPct : 0,
    endingId: saved.endingId || null,
  };
}

export function loadSavedGame() {
  const saved = safeRead(SAVE_KEY);
  if (!saved || typeof saved !== 'object' || typeof saved.currentScene !== 'string') {
    return null;
  }
  const base = createInitialState();
  currentState = {
    ...base,
    ...saved,
    visitedScenes: Array.isArray(saved.visitedScenes) ? [...new Set(saved.visitedScenes)] : base.visitedScenes,
    items: Array.isArray(saved.items) ? [...new Set(saved.items)] : base.items,
    clues: Array.isArray(saved.clues) ? [...new Set(saved.clues)] : base.clues,
    inspectedHotspots: Array.isArray(saved.inspectedHotspots) ? [...new Set(saved.inspectedHotspots)] : [],
    flags: saved.flags && typeof saved.flags === 'object' ? { ...saved.flags } : {},
    trust: {
      ...base.trust,
      ...(saved.trust && typeof saved.trust === 'object' ? saved.trust : {}),
    },
    history: Array.isArray(saved.history) ? saved.history : base.history,
  };
  return currentState;
}

export function saveGame() {
  currentState.savedAt = new Date().toISOString();
  return safeWrite(SAVE_KEY, currentState);
}

export function clearSavedGame() {
  safeRemove(SAVE_KEY);
}

export function resetGame() {
  currentState = createInitialState();
  saveGame();
  return currentState;
}

export function hasItem(itemId) {
  return currentState.items.includes(itemId);
}

export function addItem(itemId) {
  if (!itemId || currentState.items.includes(itemId)) return false;
  currentState.items.push(itemId);
  return true;
}

export function removeItem(itemId) {
  const idx = currentState.items.indexOf(itemId);
  if (idx === -1) return false;
  currentState.items.splice(idx, 1);
  return true;
}

export function hasClue(clueId) {
  return currentState.clues.includes(clueId);
}

export function addClue(clueId) {
  if (!clueId || currentState.clues.includes(clueId)) return false;
  currentState.clues.push(clueId);
  return true;
}

export function hasFlag(flagName) {
  return Boolean(currentState.flags[flagName]);
}

export function setFlag(flagName, value = true) {
  currentState.flags[flagName] = value;
}

export function getTrust(characterId) {
  return typeof currentState.trust[characterId] === 'number' ? currentState.trust[characterId] : 50;
}

export function adjustTrust(characterId, delta) {
  if (typeof delta !== 'number' || delta === 0) return 0;
  const before = getTrust(characterId);
  const after = clamp(before + delta, 0, 100);
  currentState.trust[characterId] = after;
  return after - before;
}

export function hasInspectedHotspot(hotspotKey) {
  return currentState.inspectedHotspots.includes(hotspotKey);
}

export function markHotspotInspected(hotspotKey) {
  if (!currentState.inspectedHotspots.includes(hotspotKey)) {
    currentState.inspectedHotspots.push(hotspotKey);
    return true;
  }
  return false;
}

export function addHistoryEntry(location, text) {
  currentState.history.push({
    time: formatClock(currentState.timeMinutes),
    location,
    text,
  });
  if (currentState.history.length > 60) {
    currentState.history = currentState.history.slice(-60);
  }
}

export function advanceTime(minutes) {
  if (typeof minutes === 'number' && minutes > 0) {
    currentState.timeMinutes += minutes;
  }
}

export function visitScene(sceneId, progressHint) {
  currentState.currentScene = sceneId;
  if (!currentState.visitedScenes.includes(sceneId)) {
    currentState.visitedScenes.push(sceneId);
  }
  if (typeof progressHint === 'number') {
    currentState.progressPct = Math.max(currentState.progressPct, clamp(progressHint, 0, 100));
  }
}

export function checkCondition(condition) {
  if (!condition) return true;

  if (condition.item && !hasItem(condition.item)) return false;
  if (condition.missingItem && hasItem(condition.missingItem)) return false;
  if (condition.itemsAll && !condition.itemsAll.every((id) => hasItem(id))) return false;

  if (condition.clue && !hasClue(condition.clue)) return false;
  if (condition.cluesAny && !condition.cluesAny.some((id) => hasClue(id))) return false;

  if (condition.flag && !hasFlag(condition.flag)) return false;
  if (condition.notFlag && hasFlag(condition.notFlag)) return false;
  if (condition.flagsAll && !condition.flagsAll.every((f) => hasFlag(f))) return false;

  if (condition.trustMin) {
    for (const [charId, minVal] of Object.entries(condition.trustMin)) {
      if (getTrust(charId) < minVal) return false;
    }
  }
  if (condition.trustMax) {
    for (const [charId, maxVal] of Object.entries(condition.trustMax)) {
      if (getTrust(charId) > maxVal) return false;
    }
  }

  return true;
}

export function applyEffects(effects, locationLabel) {
  const notifications = [];
  if (!effects) return notifications;

  if (effects.addItems) {
    for (const id of effects.addItems) {
      if (addItem(id)) {
        notifications.push({ type: 'item', id });
      }
    }
  }

  if (effects.removeItems) {
    for (const id of effects.removeItems) {
      removeItem(id);
    }
  }

  if (effects.addClues) {
    for (const id of effects.addClues) {
      if (addClue(id)) {
        notifications.push({ type: 'clue', id });
      }
    }
  }

  if (effects.setFlags) {
    for (const [flagName, value] of Object.entries(effects.setFlags)) {
      setFlag(flagName, value);
    }
  }

  if (effects.trust) {
    for (const [charId, delta] of Object.entries(effects.trust)) {
      const actualDelta = adjustTrust(charId, delta);
      if (actualDelta !== 0) {
        notifications.push({ type: 'trust', id: charId, delta: actualDelta });
      }
    }
  }

  if (effects.timeDelta) {
    advanceTime(effects.timeDelta);
  }

  if (effects.log) {
    addHistoryEntry(locationLabel || 'Enquête', effects.log);
  }

  return notifications;
}

export function getUnlockedEndings() {
  return [...unlockedEndings];
}

export function unlockEnding(endingId) {
  currentState.endingId = endingId;
  currentState.progressPct = 100;
  let isNew = false;
  if (endingId && !unlockedEndings.includes(endingId)) {
    unlockedEndings.push(endingId);
    safeWrite(ARCHIVE_KEY, unlockedEndings);
    isNew = true;
  }
  saveGame();
  return isNew;
}
