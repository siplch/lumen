// ═══════════════════════════════════════════════════════════════════════════
// LUMEN — App Logic
// ═══════════════════════════════════════════════════════════════════════════

const STAGE_ORDER = ['seeing', 'understanding', 'ascending', 'resting'];
const STAGE_LABELS = {
  seeing: 'Seeing',
  understanding: 'Understanding',
  ascending: 'Ascending',
  resting: 'Resting'
};
const STAGE_NUMERALS = {
  seeing: 'I',
  understanding: 'II',
  ascending: 'III',
  resting: 'IV'
};
const VOICE_LABELS = {
  director: 'guide',
  thomistic: 'Thomistic',
  augustinian: 'Augustinian'
};

// ─── STATE ──────────────────────────────────────────────────────────────────

const state = {
  screen: 'home',
  contemplationKey: null,
  duration: null,
  stageIdx: 0,
  lineIdx: 0
};

// ─── DOM HELPERS ────────────────────────────────────────────────────────────

const $ = (id) => document.getElementById(id);

function showScreen(name) {
  ['home', 'duration', 'session', 'closing'].forEach(s => {
    const el = $(`screen-${s}`);
    if (s === name) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
  state.screen = name;
  window.scrollTo(0, 0);
}

function formatLine(text) {
  // Convert *italic* markers to <em> tags
  // Escape any HTML first for safety
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

// ─── HOME SCREEN ────────────────────────────────────────────────────────────

function renderHome() {
  const list = $('contemplation-list');
  list.innerHTML = '';

  Object.entries(CONTEMPLATIONS).forEach(([key, c]) => {
    const btn = document.createElement('button');
    btn.className = 'contemplation-card';
    btn.innerHTML = `
      <h2 class="card-title">${c.title}</h2>
      <p class="card-subtitle">${c.subtitle}</p>
    `;
    btn.addEventListener('click', () => selectContemplation(key));
    list.appendChild(btn);
  });
}

function selectContemplation(key) {
  state.contemplationKey = key;
  renderDuration();
  showScreen('duration');
}

// ─── DURATION SCREEN ────────────────────────────────────────────────────────

function renderDuration() {
  const c = CONTEMPLATIONS[state.contemplationKey];
  $('duration-title').textContent = c.title;
  $('duration-epigraph').textContent = c.epigraph;
}

function selectDuration(duration) {
  state.duration = duration;
  state.stageIdx = 0;
  state.lineIdx = 0;
  renderSession();
  showScreen('session');
}

// ─── SESSION SCREEN ─────────────────────────────────────────────────────────

function renderSession() {
  const c = CONTEMPLATIONS[state.contemplationKey];
  const stageKey = STAGE_ORDER[state.stageIdx];
  const stage = c.stages[stageKey];
  const lines = stage[state.duration];
  const line = lines[state.lineIdx];

  // Progress dots
  const progress = $('session-progress');
  progress.innerHTML = '';
  STAGE_ORDER.forEach((s, i) => {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    if (i === state.stageIdx) dot.classList.add('active');
    else if (i < state.stageIdx) dot.classList.add('past');
    progress.appendChild(dot);
  });

  // Stage header — re-trigger animation by replacing the element
  const oldHeader = $('stage-header');
  const newHeader = oldHeader.cloneNode(true);
  oldHeader.parentNode.replaceChild(newHeader, oldHeader);
  newHeader.querySelector('#stage-numeral').textContent = STAGE_NUMERALS[stageKey];
  newHeader.querySelector('#stage-label').textContent = STAGE_LABELS[stageKey];
  newHeader.querySelector('#stage-voice').textContent = `in the ${VOICE_LABELS[stage.voice]} voice`;

  // Session line — re-trigger animation
  const oldLine = $('session-line');
  const newLine = oldLine.cloneNode(false);
  newLine.innerHTML = formatLine(line);
  oldLine.parentNode.replaceChild(newLine, oldLine);

  // Line counter
  $('line-counter').textContent = `${state.lineIdx + 1} of ${lines.length}`;

  // Back button
  const canGoBack = !(state.stageIdx === 0 && state.lineIdx === 0);
  $('session-back').disabled = !canGoBack;
}

function advance() {
  const c = CONTEMPLATIONS[state.contemplationKey];
  const stageKey = STAGE_ORDER[state.stageIdx];
  const lines = c.stages[stageKey][state.duration];

  if (state.lineIdx < lines.length - 1) {
    state.lineIdx++;
    renderSession();
  } else if (state.stageIdx < STAGE_ORDER.length - 1) {
    state.stageIdx++;
    state.lineIdx = 0;
    renderSession();
  } else {
    renderClosing();
    showScreen('closing');
  }
}

function goBack() {
  if (state.lineIdx > 0) {
    state.lineIdx--;
    renderSession();
  } else if (state.stageIdx > 0) {
    const c = CONTEMPLATIONS[state.contemplationKey];
    state.stageIdx--;
    const prevStage = STAGE_ORDER[state.stageIdx];
    const prevLines = c.stages[prevStage][state.duration];
    state.lineIdx = prevLines.length - 1;
    renderSession();
  }
}

// ─── CLOSING SCREEN ─────────────────────────────────────────────────────────

function renderClosing() {
  const c = CONTEMPLATIONS[state.contemplationKey];
  $('closing-scripture').textContent = c.epigraph;
}

function reset() {
  state.contemplationKey = null;
  state.duration = null;
  state.stageIdx = 0;
  state.lineIdx = 0;
  showScreen('home');
}

// ─── EVENT WIRING ───────────────────────────────────────────────────────────

function init() {
  renderHome();

  // Duration screen
  $('duration-back').addEventListener('click', reset);
  document.querySelectorAll('.duration-btn').forEach(btn => {
    btn.addEventListener('click', () => selectDuration(btn.dataset.duration));
  });

  // Session screen
  $('session-next').addEventListener('click', advance);
  $('session-back').addEventListener('click', goBack);

  // Closing screen
  $('closing-done').addEventListener('click', reset);

  // Keyboard nav (for anyone using on desktop)
  document.addEventListener('keydown', (e) => {
    if (state.screen !== 'session') return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      advance();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (!$('session-back').disabled) goBack();
    }
  });

  showScreen('home');
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
