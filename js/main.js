// Point d'entrée principal : orchestration des écrans, interactions, typewriter et modales

import { sound } from './audio.js';
import { SceneEngine, createPortraitSVG } from './engine.js';
import {
  applyEffects,
  checkCondition,
  formatClock,
  formatSavedTimestamp,
  getPrefs,
  getSavedSummary,
  getState,
  getTrust,
  getUnlockedEndings,
  hasInspectedHotspot,
  hasSavedGame,
  loadSavedGame,
  markHotspotInspected,
  resetGame,
  saveGame,
  unlockEnding,
  updatePrefs,
  visitScene,
} from './state.js';
import { CHARACTERS, CLUES, ENDINGS, ENDING_ORDER, ITEMS, SCENES } from './story.js';

const dom = {
  canvas: document.getElementById('scene-canvas'),
  curtain: document.getElementById('transition-curtain'),

  screenTitle: document.getElementById('screen-title'),
  screenGame: document.getElementById('screen-game'),
  screenEnding: document.getElementById('screen-ending'),

  btnContinue: document.getElementById('btn-continue'),
  btnNewGame: document.getElementById('btn-new-game'),
  btnOpenArchive: document.getElementById('btn-open-archive'),
  btnTitleAudio: document.getElementById('btn-title-audio'),
  titleSaveInfo: document.getElementById('title-save-info'),

  hudChapter: document.getElementById('hud-chapter'),
  hudLocation: document.getElementById('hud-location'),
  hudTime: document.getElementById('hud-time'),
  hudProgress: document.getElementById('hud-progress'),
  badgeClues: document.getElementById('badge-clues'),
  badgeItems: document.getElementById('badge-items'),
  btnJournal: document.getElementById('btn-journal'),
  btnInventory: document.getElementById('btn-inventory'),
  btnAudioToggle: document.getElementById('btn-audio-toggle'),
  btnMenu: document.getElementById('btn-menu'),

  hotspotLayer: document.getElementById('hotspot-layer'),
  viewportSceneLabel: document.getElementById('viewport-scene-label'),
  viewportHotspotHint: document.getElementById('viewport-hotspot-hint'),
  inspectionCard: document.getElementById('inspection-card'),
  inspectionTitle: document.getElementById('inspection-title'),
  inspectionText: document.getElementById('inspection-text'),
  btnCloseInspection: document.getElementById('btn-close-inspection'),

  speakerBlock: document.getElementById('speaker-block'),
  speakerAvatar: document.getElementById('speaker-avatar'),
  speakerName: document.getElementById('speaker-name'),
  speakerRole: document.getElementById('speaker-role'),
  sceneMoodMeta: document.getElementById('scene-mood-meta'),
  narrativeBody: document.getElementById('narrative-body'),
  choicesContainer: document.getElementById('choices-container'),
  saveIndicator: document.getElementById('save-indicator'),
  btnSkipType: document.getElementById('btn-skip-type'),

  endingKicker: document.getElementById('ending-kicker'),
  endingTitle: document.getElementById('ending-title'),
  endingSubtitle: document.getElementById('ending-subtitle'),
  endingEpilogue: document.getElementById('ending-epilogue'),
  endingStatClues: document.getElementById('ending-stat-clues'),
  endingStatItems: document.getElementById('ending-stat-items'),
  endingStatChoices: document.getElementById('ending-stat-choices'),
  endingStatArchive: document.getElementById('ending-stat-archive'),
  endingRelations: document.getElementById('ending-relations'),
  btnEndingRestart: document.getElementById('btn-ending-restart'),
  btnEndingArchive: document.getElementById('btn-ending-archive'),
  btnEndingTitle: document.getElementById('btn-ending-title'),

  modalMenu: document.getElementById('modal-menu'),
  btnCloseMenu: document.getElementById('btn-close-menu'),
  btnMenuAudio: document.getElementById('btn-menu-audio'),
  btnMenuMotion: document.getElementById('btn-menu-motion'),
  menuSaveMeta: document.getElementById('menu-save-meta'),
  btnMenuResume: document.getElementById('btn-menu-resume'),
  btnMenuSave: document.getElementById('btn-menu-save'),
  btnMenuArchive: document.getElementById('btn-menu-archive'),
  btnMenuRestart: document.getElementById('btn-menu-restart'),
  btnMenuTitle: document.getElementById('btn-menu-title'),
  speedButtons: Array.from(document.querySelectorAll('.seg-btn[data-speed]')),

  modalJournal: document.getElementById('modal-journal'),
  btnCloseJournal: document.getElementById('btn-close-journal'),
  journalTabs: Array.from(document.querySelectorAll('.tab-btn[data-tab]')),
  journalContent: document.getElementById('journal-content'),

  modalArchive: document.getElementById('modal-archive'),
  btnCloseArchive: document.getElementById('btn-close-archive'),
  archiveContent: document.getElementById('archive-content'),

  modalConfirm: document.getElementById('modal-confirm'),
  btnCloseConfirm: document.getElementById('btn-close-confirm'),
  btnConfirmCancel: document.getElementById('btn-confirm-cancel'),
  btnConfirmOk: document.getElementById('btn-confirm-ok'),

  toastContainer: document.getElementById('toast-container'),
};

const sceneEngine = new SceneEngine(dom.canvas);

let activeScreen = 'title';
let activeJournalTab = 'clues';
let typingTimer = null;
let isTyping = false;
let currentParagraphs = [];
let confirmCallback = null;
let transitionLock = false;

// ===========================
// UTILITAIRES D'INTERFACE
// ===========================
function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function showToast(message, variant = 'amber') {
  const el = document.createElement('div');
  el.className = `toast${variant === 'sea' ? ' is-sea' : ''}`;
  el.textContent = message;
  dom.toastContainer.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-visible'));
  window.setTimeout(() => {
    el.classList.remove('is-visible');
    window.setTimeout(() => el.remove(), 260);
  }, 3200);
}

function notifyEffects(notifications) {
  let playedClue = false;
  let playedItem = false;

  for (const n of notifications) {
    if (n.type === 'clue' && CLUES[n.id]) {
      showToast(`Indice ajouté : ${CLUES[n.id].title}`, 'sea');
      if (!playedClue) {
        sound.playClue();
        playedClue = true;
      }
    } else if (n.type === 'item' && ITEMS[n.id]) {
      showToast(`Objet trouvé : ${ITEMS[n.id].name}`, 'amber');
      if (!playedItem) {
        sound.playItem();
        playedItem = true;
      }
    } else if (n.type === 'trust' && CHARACTERS[n.id]) {
      const sign = n.delta > 0 ? '+' : '';
      showToast(`${CHARACTERS[n.id].name} : confiance ${sign}${n.delta}`, n.delta > 0 ? 'sea' : 'amber');
    }
  }
}

function applyPrefsToUI() {
  const prefs = getPrefs();
  sound.setEnabled(prefs.audioEnabled);
  sceneEngine.setMotionEnabled(prefs.motionEnabled);

  dom.btnTitleAudio.textContent = `Son : ${prefs.audioEnabled ? 'activé' : 'coupé'}`;
  dom.btnAudioToggle.textContent = prefs.audioEnabled ? 'Son' : 'Muet';
  dom.btnAudioToggle.setAttribute('aria-pressed', String(prefs.audioEnabled));
  dom.btnMenuAudio.textContent = prefs.audioEnabled ? 'Activé' : 'Coupé';
  dom.btnMenuMotion.textContent = prefs.motionEnabled ? 'Animée' : 'Réduite';

  for (const btn of dom.speedButtons) {
    btn.classList.toggle('is-active', btn.dataset.speed === prefs.textSpeed);
  }
}

function switchScreen(name, afterFade) {
  activeScreen = name;
  dom.screenTitle.hidden = name !== 'title';
  dom.screenGame.hidden = name !== 'game';
  dom.screenEnding.hidden = name !== 'ending';
  if (typeof afterFade === 'function') afterFade();
}

function runWithTransition(callback, visualOverride) {
  if (transitionLock) return;
  transitionLock = true;
  sound.playTransition();
  dom.curtain.classList.add('is-visible');

  window.setTimeout(() => {
    callback();
    if (visualOverride) {
      sceneEngine.setScene(visualOverride);
    }
    window.setTimeout(() => {
      dom.curtain.classList.remove('is-visible');
      transitionLock = false;
    }, 60);
  }, 240);
}

// ===========================
// ÉCRAN TITRE
// ===========================
function refreshTitleScreen() {
  const summary = getSavedSummary();
  const hasSave = Boolean(summary && !summary.endingId && SCENES[summary.currentScene]);

  dom.btnContinue.hidden = !hasSave;
  if (hasSave && summary) {
    const scene = SCENES[summary.currentScene];
    dom.titleSaveInfo.hidden = false;
    dom.titleSaveInfo.textContent = `Partie sauvegardée : ${scene.chapter} · ${scene.location} · ${formatClock(summary.timeMinutes)} · ${summary.cluesCount} indice${summary.cluesCount > 1 ? 's' : ''}`;
    dom.btnNewGame.classList.remove('btn-primary');
    dom.btnNewGame.classList.add('btn-ghost');
  } else {
    dom.titleSaveInfo.hidden = true;
    dom.btnNewGame.classList.add('btn-primary');
    dom.btnNewGame.classList.remove('btn-ghost');
  }

  const unlocked = getUnlockedEndings().length;
  dom.btnOpenArchive.textContent = unlocked > 0 ? `Archives des fins (${unlocked}/5)` : 'Archives des fins';
}

function openConfirmRestart(onConfirm) {
  confirmCallback = onConfirm;
  dom.modalConfirm.hidden = false;
  dom.btnConfirmCancel.focus();
}

function closeConfirm() {
  confirmCallback = null;
  dom.modalConfirm.hidden = true;
}

// ===========================
// EFFET MACHINE À ÉCRIRE (HTML SÛR)
// ===========================
function stopTyping() {
  if (typingTimer !== null) {
    window.clearInterval(typingTimer);
    typingTimer = null;
  }
  isTyping = false;
  dom.btnSkipType.hidden = true;
  dom.choicesContainer.classList.remove('is-typing');
}

function renderFullNarrative() {
  stopTyping();
  dom.narrativeBody.innerHTML = currentParagraphs.map((p) => `<p>${p}</p>`).join('');
}

function startTypewriter(paragraphs) {
  currentParagraphs = paragraphs;
  stopTyping();

  const speed = getPrefs().textSpeed;
  if (speed === 'instant') {
    renderFullNarrative();
    return;
  }

  // Découpe les paragraphes en fragments HTML (balises intactes + caractères texte)
  const fullHtml = paragraphs.map((p) => `<p>${p}</p>`).join('');
  const tokens = fullHtml.match(/<[^>]+>|[^<]/g) || [];
  let cursor = 0;
  let rendered = '';
  const charsPerTick = speed === 'slow' ? 1 : 3;
  const intervalMs = speed === 'slow' ? 22 : 18;

  isTyping = true;
  dom.narrativeBody.innerHTML = '';
  dom.btnSkipType.hidden = false;
  dom.choicesContainer.classList.add('is-typing');

  typingTimer = window.setInterval(() => {
    let addedText = false;
    let count = 0;
    while (cursor < tokens.length && count < charsPerTick) {
      const tok = tokens[cursor];
      rendered += tok;
      cursor += 1;
      if (!tok.startsWith('<')) {
        count += 1;
        addedText = true;
      }
    }

    dom.narrativeBody.innerHTML = rendered;
    if (addedText && cursor % 9 === 0) {
      sound.playTypeTick();
    }

    if (cursor >= tokens.length) {
      renderFullNarrative();
    }
  }, intervalMs);
}

// ===========================
// RENDU D'UNE SCÈNE DE JEU
// ===========================
function updateHud(scene) {
  const state = getState();
  dom.hudChapter.textContent = scene.chapter;
  dom.hudLocation.textContent = scene.location;
  dom.hudTime.textContent = formatClock(state.timeMinutes);
  dom.hudProgress.textContent = `${state.progressPct} %`;

  dom.badgeClues.textContent = String(state.clues.length);
  dom.badgeClues.hidden = state.clues.length === 0;
  dom.badgeItems.textContent = String(state.items.length);
  dom.badgeItems.hidden = state.items.length === 0;

  dom.saveIndicator.textContent = state.savedAt
    ? `Sauvegardé automatiquement (${formatSavedTimestamp(state.savedAt)})`
    : 'Sauvegarde automatique active';
}

function renderHotspots(scene) {
  dom.hotspotLayer.innerHTML = '';
  dom.inspectionCard.hidden = true;

  const hotspots = Array.isArray(scene.hotspots) ? scene.hotspots : [];
  if (hotspots.length === 0) {
    dom.viewportHotspotHint.hidden = true;
    return;
  }

  const remaining = hotspots.filter((hs) => !hasInspectedHotspot(`${scene.id}:${hs.id}`)).length;
  dom.viewportHotspotHint.hidden = false;
  dom.viewportHotspotHint.textContent =
    remaining > 0 ? `${remaining} élément${remaining > 1 ? 's' : ''} à observer` : 'Scène examinée';

  for (const hs of hotspots) {
    const key = `${scene.id}:${hs.id}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hotspot-pin${hasInspectedHotspot(key) ? ' is-inspected' : ''}`;
    btn.style.left = `${hs.x}%`;
    btn.style.top = `${hs.y}%`;
    btn.innerHTML = `<span class="hotspot-marker" aria-hidden="true"></span><span>${escapeHtml(hs.label)}</span>`;

    btn.addEventListener('click', () => {
      sound.unlock();
      const firstTime = markHotspotInspected(key);
      btn.classList.add('is-inspected');

      dom.inspectionTitle.textContent = hs.title;
      dom.inspectionText.textContent = hs.text;
      dom.inspectionCard.hidden = false;

      if (firstTime && hs.effects) {
        const notes = applyEffects(hs.effects, scene.location);
        notifyEffects(notes);
        if (notes.length === 0) sound.playClick();
        saveGame();
        updateHud(scene);
      } else {
        sound.playClick();
      }

      const left = hotspots.filter((item) => !hasInspectedHotspot(`${scene.id}:${item.id}`)).length;
      dom.viewportHotspotHint.textContent =
        left > 0 ? `${left} élément${left > 1 ? 's' : ''} à observer` : 'Scène examinée';
    });

    dom.hotspotLayer.appendChild(btn);
  }
}

function renderChoices(scene) {
  dom.choicesContainer.innerHTML = '';

  const choices = Array.isArray(scene.choices) ? scene.choices : [];
  choices.forEach((choice, idx) => {
    const unlocked = checkCondition(choice.condition);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.disabled = !unlocked;
    btn.dataset.choiceIndex = String(idx);

    let reqHtml = '';
    if (choice.hint) {
      const cls = !unlocked ? ' is-missing' : choice.ending === 'echo_profondeurs' ? ' is-sea' : '';
      reqHtml = `<span class="choice-req${cls}">${escapeHtml(unlocked ? choice.hint : `Verrouillé · ${choice.hint}`)}</span>`;
    }

    btn.innerHTML = `
      <span class="choice-main">
        <span class="choice-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="choice-label">${escapeHtml(choice.label)}</span>
      </span>
      ${reqHtml}
    `;

    btn.addEventListener('click', () => {
      if (!unlocked) return;
      sound.unlock();
      if (isTyping) {
        renderFullNarrative();
        return;
      }
      sound.playChoice();

      if (choice.effects) {
        const notes = applyEffects(choice.effects, scene.location);
        notifyEffects(notes);
      }

      if (choice.ending) {
        goToEnding(choice.ending);
      } else if (choice.next && SCENES[choice.next]) {
        goToScene(choice.next);
      }
    });

    dom.choicesContainer.appendChild(btn);
  });
}

function renderScene(sceneId, skipEnterEffects = false) {
  const scene = SCENES[sceneId];
  if (!scene) return;

  const firstVisit = !getState().visitedScenes.includes(sceneId);
  visitScene(sceneId, scene.progress);

  if (!skipEnterEffects && firstVisit && scene.onEnter) {
    const notes = applyEffects(scene.onEnter, scene.location);
    notifyEffects(notes);
  }

  if (scene.mood === 'radio') {
    sound.playRadioBeep();
  }

  sceneEngine.setScene(scene.visual);
  sound.setMood(scene.mood);

  dom.viewportSceneLabel.textContent = scene.caption || scene.location;

  if (scene.speaker && CHARACTERS[scene.speaker]) {
    const ch = CHARACTERS[scene.speaker];
    dom.speakerBlock.hidden = false;
    dom.speakerAvatar.innerHTML = createPortraitSVG(ch);
    dom.speakerName.textContent = ch.name;
    dom.speakerRole.textContent = ch.role;
  } else {
    dom.speakerBlock.hidden = true;
    dom.speakerAvatar.innerHTML = '';
  }

  dom.sceneMoodMeta.textContent = `${scene.chapter} · ${formatClock(getState().timeMinutes)}`;

  renderHotspots(scene);
  renderChoices(scene);
  startTypewriter(scene.paragraphs);

  saveGame();
  updateHud(scene);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToScene(sceneId) {
  const nextScene = SCENES[sceneId];
  if (!nextScene) return;
  runWithTransition(() => {
    switchScreen('game');
    renderScene(sceneId, false);
  }, nextScene.visual);
}

// ===========================
// ÉCRAN DE FIN
// ===========================
function goToEnding(endingId) {
  const ending = ENDINGS[endingId];
  if (!ending) return;

  const isNewEnding = unlockEnding(endingId);
  runWithTransition(() => {
    stopTyping();
    switchScreen('ending');
    sceneEngine.setScene(ending.visual);
    sound.setMood(ending.mood);
    sound.playEnding(ending.tone);

    const state = getState();
    const archiveCount = getUnlockedEndings().length;

    dom.endingKicker.textContent = `Fin ${ending.number} sur ${ending.total} · ${ending.tag}${isNewEnding ? ' · Nouvelle fin débloquée' : ''}`;
    dom.endingTitle.textContent = ending.title;
    dom.endingSubtitle.textContent = ending.subtitle;
    dom.endingEpilogue.innerHTML = ending.epilogue.map((p) => `<p>${p}</p>`).join('');

    dom.endingStatClues.textContent = `${state.clues.length} / ${Object.keys(CLUES).length}`;
    dom.endingStatItems.textContent = `${state.items.length}`;
    dom.endingStatChoices.textContent = `${Math.max(1, state.history.length - 1)}`;
    dom.endingStatArchive.textContent = `${archiveCount} / ${ending.total}`;

    dom.endingRelations.innerHTML = Object.values(CHARACTERS)
      .map((ch) => `<span>${escapeHtml(ch.name)} : <strong class="mono-num">${getTrust(ch.id)}/100</strong></span>`)
      .join('');

    refreshTitleScreen();
  }, ending.visual);
}

// ===========================
// MODALES : MENU, JOURNAL, ARCHIVES
// ===========================
function openMenu() {
  sound.playClick();
  const state = getState();
  dom.menuSaveMeta.textContent = `Dernière sauvegarde : ${formatSavedTimestamp(state.savedAt)}`;
  dom.modalMenu.hidden = false;
  dom.btnMenuResume.focus();
}

function closeMenu() {
  dom.modalMenu.hidden = true;
}

function renderJournalTab(tabName) {
  activeJournalTab = tabName;
  for (const tab of dom.journalTabs) {
    const active = tab.dataset.tab === tabName;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  }

  const state = getState();
  let html = '';

  if (tabName === 'clues') {
    if (state.clues.length === 0) {
      html = '<p class="empty-state">Aucun indice consigné pour le moment.</p>';
    } else {
      html = `<div class="entry-list">${state.clues
        .map((id) => {
          const c = CLUES[id];
          if (!c) return '';
          return `
            <article class="entry-item">
              <div class="entry-item-head">
                <h3 class="entry-item-title">${escapeHtml(c.title)}</h3>
                <span class="entry-item-meta">Indice vérifié</span>
              </div>
              <p class="entry-item-desc">${escapeHtml(c.summary)}</p>
            </article>
          `;
        })
        .join('')}</div>`;
    }
  } else if (tabName === 'items') {
    if (state.items.length === 0) {
      html = '<p class="empty-state">Votre sac est vide.</p>';
    } else {
      html = `<div class="entry-list">${state.items
        .map((id) => {
          const item = ITEMS[id];
          if (!item) return '';
          return `
            <article class="entry-item">
              <div class="entry-item-head">
                <h3 class="entry-item-title">${escapeHtml(item.name)}</h3>
                <span class="entry-item-meta">${escapeHtml(item.origin)}</span>
              </div>
              <p class="entry-item-desc">${escapeHtml(item.description)}</p>
            </article>
          `;
        })
        .join('')}</div>`;
    }
  } else if (tabName === 'characters') {
    html = `<div class="entry-list">${Object.values(CHARACTERS)
      .map((ch) => {
        const trust = getTrust(ch.id);
        const stateLabel = trust >= 70 ? 'Confiance élevée' : trust <= 35 ? 'Méfiance marquée' : 'Relation fragile';
        const barClass = trust >= 70 ? 'is-high' : trust <= 35 ? 'is-low' : '';
        return `
          <article class="entry-item">
            <div class="entry-item-head">
              <h3 class="entry-item-title">${escapeHtml(ch.name)}</h3>
              <span class="entry-item-meta">${escapeHtml(ch.role)}</span>
            </div>
            <p class="entry-item-desc">${escapeHtml(ch.bio)}</p>
            <div class="relation-bar-wrap">
              <div class="relation-bar-label">
                <span>${stateLabel}</span>
                <span class="mono-num">${trust} / 100</span>
              </div>
              <div class="relation-bar-track">
                <div class="relation-bar-fill ${barClass}" style="width: ${trust}%"></div>
              </div>
            </div>
          </article>
        `;
      })
      .join('')}</div>`;
  } else if (tabName === 'history') {
    const entries = [...state.history].reverse();
    html = entries.length === 0
      ? '<p class="empty-state">Aucune entrée dans le journal.</p>'
      : entries
          .map(
            (e) => `
              <div class="history-item">
                <span class="history-time">${escapeHtml(e.time)}</span>
                <span class="history-text"><strong>${escapeHtml(e.location)}</strong> — ${escapeHtml(e.text)}</span>
              </div>
            `
          )
          .join('');
  }

  dom.journalContent.innerHTML = html;
}

function openJournal(tabName = 'clues') {
  sound.playClick();
  renderJournalTab(tabName);
  dom.modalJournal.hidden = false;
}

function closeJournal() {
  dom.modalJournal.hidden = true;
}

function openArchive() {
  sound.playClick();
  const unlocked = new Set(getUnlockedEndings());
  dom.archiveContent.innerHTML = `<div class="entry-list">${ENDING_ORDER.map((id) => {
    const end = ENDINGS[id];
    const isUnlocked = unlocked.has(id);
    return `
      <article class="entry-item archive-item ${isUnlocked ? 'is-unlocked' : 'is-locked'}">
        <div class="entry-item-head">
          <h3 class="entry-item-title">${isUnlocked ? escapeHtml(end.title) : `Fin ${end.number} non découverte`}</h3>
          <span class="entry-item-meta">${isUnlocked ? `${escapeHtml(end.tag)} · Débloquée` : `Fin ${end.number} sur ${end.total}`}</span>
        </div>
        <p class="entry-item-desc">${
          isUnlocked
            ? escapeHtml(end.subtitle)
            : 'Prenez des décisions différentes ou explorez davantage Kermor pour découvrir cette issue.'
        }</p>
      </article>
    `;
  }).join('')}</div>`;
  dom.modalArchive.hidden = false;
}

function closeArchive() {
  dom.modalArchive.hidden = true;
}

// ===========================
// CONNEXION DES ÉVÉNEMENTS
// ===========================
function startNewGame() {
  sound.unlock();
  resetGame();
  closeMenu();
  closeConfirm();
  runWithTransition(() => {
    switchScreen('game');
    renderScene('quai_arrivee', false);
  }, 'harbor');
}

function continueGame() {
  sound.unlock();
  const loaded = loadSavedGame();
  if (!loaded || !SCENES[loaded.currentScene]) {
    startNewGame();
    return;
  }
  runWithTransition(() => {
    switchScreen('game');
    renderScene(loaded.currentScene, true);
  }, SCENES[loaded.currentScene].visual);
}

function returnToTitle() {
  closeMenu();
  closeJournal();
  closeArchive();
  stopTyping();
  refreshTitleScreen();
  runWithTransition(() => {
    switchScreen('title');
    sceneEngine.setScene('title');
    sound.setMood('storm');
  }, 'title');
}

function toggleAudio() {
  sound.unlock();
  const next = !getPrefs().audioEnabled;
  updatePrefs({ audioEnabled: next });
  applyPrefsToUI();
  if (next) sound.playClick();
}

function bindEvents() {
  // Débloquer l'audio dès la première interaction utilisateur
  window.addEventListener('pointerdown', () => sound.unlock(), { once: true });

  // Écran titre
  dom.btnContinue.addEventListener('click', continueGame);
  dom.btnNewGame.addEventListener('click', () => {
    if (hasSavedGame() && !getSavedSummary()?.endingId) {
      sound.playClick();
      openConfirmRestart(startNewGame);
    } else {
      startNewGame();
    }
  });
  dom.btnOpenArchive.addEventListener('click', openArchive);
  dom.btnTitleAudio.addEventListener('click', toggleAudio);

  // Barre supérieure en jeu
  dom.btnJournal.addEventListener('click', () => openJournal('clues'));
  dom.btnInventory.addEventListener('click', () => openJournal('items'));
  dom.btnAudioToggle.addEventListener('click', toggleAudio);
  dom.btnMenu.addEventListener('click', openMenu);

  // Interactions texte / inspection
  dom.narrativeBody.addEventListener('click', () => {
    if (isTyping) renderFullNarrative();
  });
  dom.btnSkipType.addEventListener('click', () => renderFullNarrative());
  dom.btnCloseInspection.addEventListener('click', () => {
    sound.playClick();
    dom.inspectionCard.hidden = true;
  });

  // Écran de fin
  dom.btnEndingRestart.addEventListener('click', startNewGame);
  dom.btnEndingArchive.addEventListener('click', openArchive);
  dom.btnEndingTitle.addEventListener('click', returnToTitle);

  // Menu pause
  dom.btnCloseMenu.addEventListener('click', closeMenu);
  dom.btnMenuResume.addEventListener('click', closeMenu);
  dom.btnMenuAudio.addEventListener('click', toggleAudio);
  dom.btnMenuMotion.addEventListener('click', () => {
    const next = !getPrefs().motionEnabled;
    updatePrefs({ motionEnabled: next });
    applyPrefsToUI();
    sound.playClick();
  });
  dom.speedButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      updatePrefs({ textSpeed: btn.dataset.speed });
      applyPrefsToUI();
      sound.playClick();
    });
  });
  dom.btnMenuSave.addEventListener('click', () => {
    saveGame();
    const savedAt = formatSavedTimestamp(getState().savedAt);
    dom.menuSaveMeta.textContent = `Dernière sauvegarde : ${savedAt}`;
    dom.saveIndicator.textContent = `Sauvegardé automatiquement (${savedAt})`;
    sound.playItem();
    showToast('Progression sauvegardée.', 'sea');
  });
  dom.btnMenuArchive.addEventListener('click', () => {
    closeMenu();
    openArchive();
  });
  dom.btnMenuRestart.addEventListener('click', () => {
    closeMenu();
    openConfirmRestart(startNewGame);
  });
  dom.btnMenuTitle.addEventListener('click', returnToTitle);

  // Journal & onglets
  dom.btnCloseJournal.addEventListener('click', closeJournal);
  dom.journalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      sound.playClick();
      renderJournalTab(tab.dataset.tab);
    });
  });

  // Archives
  dom.btnCloseArchive.addEventListener('click', closeArchive);

  // Confirmation
  dom.btnCloseConfirm.addEventListener('click', closeConfirm);
  dom.btnConfirmCancel.addEventListener('click', closeConfirm);
  dom.btnConfirmOk.addEventListener('click', () => {
    const fn = confirmCallback;
    closeConfirm();
    if (typeof fn === 'function') fn();
  });

  // Fermer les modales en cliquant sur le fond sombre
  [
    [dom.modalMenu, closeMenu],
    [dom.modalJournal, closeJournal],
    [dom.modalArchive, closeArchive],
    [dom.modalConfirm, closeConfirm],
  ].forEach(([backdrop, closer]) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closer();
    });
  });

  // Raccourcis clavier pratiques
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!dom.modalConfirm.hidden) return closeConfirm();
      if (!dom.modalArchive.hidden) return closeArchive();
      if (!dom.modalJournal.hidden) return closeJournal();
      if (!dom.modalMenu.hidden) return closeMenu();
      if (activeScreen === 'game') return openMenu();
      return;
    }

    if (activeScreen !== 'game') return;
    if (!dom.modalMenu.hidden || !dom.modalJournal.hidden || !dom.modalArchive.hidden || !dom.modalConfirm.hidden) {
      return;
    }

    if ((e.key === ' ' || e.key === 'Enter') && isTyping) {
      e.preventDefault();
      renderFullNarrative();
      return;
    }

    if (e.key === 'j' || e.key === 'J') {
      openJournal('clues');
      return;
    }

    if (e.key === 'i' || e.key === 'I') {
      openJournal('items');
      return;
    }

    if (/^[1-9]$/.test(e.key) && !isTyping) {
      const idx = Number(e.key) - 1;
      const btn = dom.choicesContainer.querySelector(`button[data-choice-index="${idx}"]:not(:disabled)`);
      if (btn) btn.click();
    }
  });
}

// ===========================
// INITIALISATION
// ===========================
function init() {
  applyPrefsToUI();
  refreshTitleScreen();
  sceneEngine.setScene('title');
  sceneEngine.start();
  bindEvents();
}

init();
