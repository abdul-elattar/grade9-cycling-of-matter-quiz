// Streamlined, topic-by-topic + custom-part-testing app.js for Grade 9 Cycling of Matter
// Features: Auto-requeue missed questions in-quiz, shuffled balanced MCQs, True/False mode, and Word-to-Definition Matcher.

(function () {
  const DATA = window.BIO_DATA;
  const STORAGE_KEY = "bio_g9_cycling_matter_v3";

  const defaultState = {
    quizzesCompleted: 0,
    bestScore: null,
    streak: 0,
    topicScores: {
      foundations: { right: 0, total: 0 },
      water: { right: 0, total: 0 },
      carbon: { right: 0, total: 0 },
      nitrogen: { right: 0, total: 0 },
      phosphorus: { right: 0, total: 0 }
    },
    missedIds: [],
    masteredCards: [],
    solvedFlows: [],
    solvedDiagrams: [],
    hwDone: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        topicScores: { ...structuredClone(defaultState.topicScores), ...(parsed.topicScores || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Shuffle MCQ options cleanly while tracking the correct index
  function prepareQuizQuestion(rawQ, isRetry = false, retryNum = 0) {
    if (rawQ.type === "tf" || typeof rawQ.answer === "boolean") {
      return {
        ...rawQ,
        type: "tf",
        isRetry,
        instanceId: isRetry ? `${rawQ.id}_retry_${retryNum}` : rawQ.id
      };
    }
    // Keep exact slide options order only if slideExact, or shuffle all MCQs? Shuffling options makes it even less guessable!
    const indexed = rawQ.options.map((text, idx) => ({ text, isRight: idx === rawQ.answer }));
    const mixed = shuffle(indexed);
    return {
      ...rawQ,
      type: "mcq",
      options: mixed.map(x => x.text),
      answer: mixed.findIndex(x => x.isRight),
      isRetry,
      instanceId: isRetry ? `${rawQ.id}_retry_${retryNum}` : rawQ.id
    };
  }

  function getAllQuestions(format = "both") {
    const mcqs = DATA.quizQuestions.map(q => ({ ...q, type: "mcq" }));
    const tfs = DATA.trueFalseQuestions.map(q => ({ ...q, type: "tf" }));
    if (format === "mcq") return mcqs;
    if (format === "tf") return tfs;
    return [...mcqs, ...tfs];
  }

  const hwTopicMap = {
    "hw-1": "foundations",
    "hw-2": "carbon",
    "hw-3": "nitrogen",
    "hw-4": "nitrogen",
    "hw-5": "phosphorus",
    "hw-6": "foundations"
  };

  // ---------- TOP NAVIGATION ----------
  window.switchView = function (viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });

    if (viewName === "learn") renderLearnView();
    if (viewName === "quiz") renderQuizView();
    if (viewName === "sheet") renderCheatSheet();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.getElementById("brandHome").addEventListener("click", () => switchView("learn"));

  function computeOverallReadiness() {
    const qRight = Object.values(state.topicScores).reduce((a, b) => a + b.right, 0);
    const qTotal = Object.values(state.topicScores).reduce((a, b) => a + b.total, 0);
    const quizAcc = qTotal > 0 ? (qRight / qTotal) * 100 : 0;
    const cardPct = (state.masteredCards.length / DATA.flashcards.length) * 100;
    const flowPct = (state.solvedFlows.length / DATA.flowChains.length) * 100;
    const diagPct = (state.solvedDiagrams.length / 4) * 100;
    const hwPct = (state.hwDone.length / DATA.homeworkPg44.length) * 100;
    return Math.min(100, Math.round(quizAcc * 0.45 + cardPct * 0.2 + flowPct * 0.15 + diagPct * 0.1 + hwPct * 0.1));
  }

  // ---------- VIEW 1: STUDY BY TOPIC ----------
  let activeTopicId = "foundations";
  let topicPracticeTab = "flashcards";
  let fcIndexByTopic = {};
  let fcFlipped = false;
  let diagramMode = "explore";
  let activeHotspotId = null;
  let challengeTargetLabelId = null;
  let challengeSolved = new Set();
  let flowOrders = {};
  let hwInputs = {};
  let hwRevealed = {};
  let wordMatchStateByScope = {};

  function selectTopic(topicId) {
    activeTopicId = topicId;
    fcFlipped = false;
    activeHotspotId = null;
    challengeSolved.clear();
    challengeTargetLabelId = null;
    topicPracticeTab = DATA.diagrams[topicId] ? "diagram" : "wordmatch";
    renderLearnView();
  }

  function renderLearnView() {
    document.getElementById("overallMastery").textContent = computeOverallReadiness() + "%";

    const stepper = document.getElementById("topicStepper");
    stepper.innerHTML = DATA.topics.map((t, idx) => {
      const ts = state.topicScores[t.id] || { right: 0, total: 0 };
      const qCount = getAllQuestions("both").filter(q => q.topic === t.id).length;
      const pct = ts.total > 0 ? Math.round((ts.right / ts.total) * 100) + "% quiz" : `${qCount} quiz Qs`;
      return `
        <button class="step-tab ${t.id === activeTopicId ? "active" : ""}" data-select-topic="${t.id}">
          <div class="step-tab-num">Part ${idx + 1}</div>
          <div class="step-tab-title">${t.title}</div>
          <div class="step-tab-stat">${pct}</div>
        </button>
      `;
    }).join("");

    stepper.querySelectorAll("[data-select-topic]").forEach(btn => {
      btn.addEventListener("click", () => selectTopic(btn.dataset.selectTopic));
    });

    renderTopicWorkspace();
  }

  function renderFlowPills(flowStr) {
    const parts = flowStr.split("→").map(s => s.trim()).filter(Boolean);
    return `
      <div class="flow-chain">
        ${parts.map((p, i) => `
          <span class="flow-node">${p}</span>
          ${i < parts.length - 1 ? `<span class="flow-arrow">→</span>` : ""}
        `).join("")}
      </div>
    `;
  }

  function renderTopicWorkspace() {
    const topicIdx = DATA.topics.findIndex(t => t.id === activeTopicId);
    const topic = DATA.topics[topicIdx];
    const nextTopic = DATA.topics[topicIdx + 1] || null;
    const notes = DATA.cramNotes.filter(n => n.topic === activeTopicId);
    const videos = DATA.videoLinks.filter(v => v.topic === activeTopicId);
    const topicQs = getAllQuestions("both").filter(q => q.topic === activeTopicId);
    const topicCards = DATA.flashcards.filter(c => c.topic === activeTopicId);
    const topicFlows = DATA.flowChains.filter(f => f.topic === activeTopicId);
    const topicHws = DATA.homeworkPg44.filter(h => hwTopicMap[h.id] === activeTopicId);
    const hasDiagram = !!DATA.diagrams[activeTopicId];

    const availableTabs = [];
    if (hasDiagram) availableTabs.push({ id: "diagram", label: "Interactive Diagram" });
    availableTabs.push({ id: "wordmatch", label: `Match Words (${topicCards.length})` });
    availableTabs.push({ id: "flashcards", label: `Flashcards (${topicCards.length})` });
    if (topicFlows.length) availableTabs.push({ id: "flow", label: `Order the Steps (${topicFlows.length})` });
    if (topicHws.length) availableTabs.push({ id: "hw", label: `Pg. 44 H.W. (${topicHws.length})` });

    if (!availableTabs.some(t => t.id === topicPracticeTab)) {
      topicPracticeTab = availableTabs[0].id;
    }

    const ws = document.getElementById("topicWorkspace");
    ws.innerHTML = `
      <div class="topic-hero-bar">
        <div>
          <span class="pill pill-accent">Part ${topicIdx + 1} of ${DATA.topics.length} • ${topic.pages}</span>
          <h2>${topic.title}</h2>
          <p class="muted" style="margin:0">${topic.subtitle}</p>
        </div>
        <button class="btn btn-primary" onclick="startQuiz('${topic.id}', 'both')">
          Quiz Only This Part (${topicQs.length} Qs) →
        </button>
      </div>

      <!-- STEP 1: SIMPLE NOTES -->
      <div class="step-card">
        <div class="step-card-header">
          <div class="step-card-title">
            <span class="step-badge">1</span>
            <h3>Read &amp; Memorize</h3>
          </div>
          ${videos.length ? `
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              ${videos.map(v => `<a class="btn btn-sm btn-secondary" href="${v.url}" target="_blank" rel="noopener noreferrer">▶ ${v.title}</a>`).join("")}
            </div>
          ` : ""}
        </div>

        ${activeTopicId === "nitrogen" ? `
          <div style="margin-bottom:14px">
            <div style="font-size:0.85rem; font-weight:700">Atmosphere Gases (Slide 11):</div>
            <div class="atm-bars">
              <div class="atm-seg" style="width:78.08%; background:#16a34a">N₂ 78.08%</div>
              <div class="atm-seg" style="width:20.95%; background:#0284c7">O₂ 20.95%</div>
              <div class="atm-seg" style="width:0.97%; background:#f59e0b" title="Argon 0.93%, CO₂ 0.038%"></div>
            </div>
          </div>
        ` : ""}

        ${notes.map((n, i) => `
          <div style="${i > 0 ? "margin-top:18px; padding-top:16px; border-top:1px solid var(--border)" : ""}">
            <h4 style="margin:0 0 8px">${n.title}</h4>
            <ul class="note-list">
              ${n.points.map(p => `<li>${p}</li>`).join("")}
            </ul>
            ${n.flow ? `<div style="margin-top:10px; font-size:0.84rem; font-weight:700; color:#1e3a8a">Easy Flow to Memorize:</div>${renderFlowPills(n.flow)}` : ""}
            ${n.trap ? `<div class="trap-box"><strong>Important / Exam Trap:</strong> ${n.trap}</div>` : ""}
          </div>
        `).join("")}
      </div>

      <!-- STEP 2: PRACTICE THIS TOPIC -->
      <div class="step-card">
        <div class="step-card-header">
          <div class="step-card-title">
            <span class="step-badge">2</span>
            <h3>Practice ${topic.title}</h3>
          </div>
        </div>

        <div class="mini-tabs">
          ${availableTabs.map(t => `
            <button class="mini-tab ${topicPracticeTab === t.id ? "active" : ""}" data-ptab="${t.id}">${t.label}</button>
          `).join("")}
        </div>

        <div id="topicPracticeBody"></div>
      </div>

      <!-- STEP 3: TEST THIS TOPIC OR MOVE NEXT -->
      <div class="step-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px">
        <div class="step-card-title">
          <span class="step-badge">3</span>
          <div>
            <h3 style="margin:0">Ready to check ${topic.title}?</h3>
            <p class="muted" style="margin:2px 0 0; font-size:0.88rem">Includes Multiple Choice + True/False. Missed questions come back later until you pass them.</p>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap">
          <button class="btn btn-primary" onclick="startQuiz('${topic.id}', 'both')">Test ${topic.title} (${topicQs.length} Qs)</button>
          ${nextTopic
            ? `<button class="btn btn-secondary" id="btnNextTopic">Next: Part ${topicIdx + 2} (${nextTopic.title}) →</button>`
            : `<button class="btn btn-secondary" onclick="startQuiz('all', 'both')">Take Full Exam →</button>`
          }
        </div>
      </div>
    `;

    ws.querySelectorAll("[data-ptab]").forEach(b => {
      b.addEventListener("click", () => {
        topicPracticeTab = b.dataset.ptab;
        renderTopicWorkspace();
      });
    });

    const nextBtn = document.getElementById("btnNextTopic");
    if (nextBtn && nextTopic) {
      nextBtn.addEventListener("click", () => {
        selectTopic(nextTopic.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const body = document.getElementById("topicPracticeBody");
    if (topicPracticeTab === "diagram" && hasDiagram) renderSingleDiagram(body, activeTopicId);
    else if (topicPracticeTab === "wordmatch") renderWordMatch(body, topicCards, `topic_${activeTopicId}`);
    else if (topicPracticeTab === "flashcards") renderTopicFlashcards(body, topicCards);
    else if (topicPracticeTab === "flow") renderTopicFlows(body, topicFlows);
    else if (topicPracticeTab === "hw") renderHomeworkList(body, topicHws);
  }

  // ---------- WORD & DEFINITION MATCHER (REUSABLE) ----------
  function getWordMatchState(scopeKey, cards) {
    if (!wordMatchStateByScope[scopeKey]) {
      const rounds = [];
      const shuffledAll = shuffle(cards);
      const chunkSize = 6;
      for (let i = 0; i < shuffledAll.length; i += chunkSize) {
        rounds.push(shuffledAll.slice(i, i + chunkSize));
      }
      wordMatchStateByScope[scopeKey] = {
        rounds,
        roundIdx: 0,
        selectedWord: null,
        wrongWord: null,
        matchedIds: new Set(),
        shuffledDefs: rounds.length ? shuffle(rounds[0]) : []
      };
    }
    return wordMatchStateByScope[scopeKey];
  }

  function renderWordMatch(root, cards, scopeKey) {
    const st = getWordMatchState(scopeKey, cards);
    if (!st.rounds.length) {
      root.innerHTML = "<p class='muted'>No terms found.</p>";
      return;
    }
    const roundCards = st.rounds[st.roundIdx];
    const allMatchedInRound = st.matchedIds.size === roundCards.length;

    root.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px">
        <div>
          <strong>Match the Word with its Definition</strong>
          <span class="muted" style="font-size:0.86rem"> • Round ${st.roundIdx + 1} of ${st.rounds.length} (${st.matchedIds.size}/${roundCards.length} matched)</span>
        </div>
        <div style="display:flex; gap:8px">
          ${st.rounds.length > 1 && allMatchedInRound && st.roundIdx < st.rounds.length - 1
            ? `<button class="btn btn-sm btn-primary" id="wmNextRound">Next Round →</button>`
            : ""
          }
          <button class="btn btn-sm btn-ghost" id="wmReset">Reshuffle</button>
        </div>
      </div>

      ${allMatchedInRound ? `
        <div class="feedback-box ok" style="margin-bottom:12px">
          <strong>Round ${st.roundIdx + 1} complete!</strong>
          ${st.roundIdx < st.rounds.length - 1 ? "Click <em>Next Round</em> for the remaining words." : "You matched every word in this set!"}
        </div>
      ` : `<p class="muted" style="margin:0 0 10px; font-size:0.86rem">Click a term on the left, then click its matching definition on the right.</p>`}

      <div class="match-grid">
        <div class="match-col">
          ${roundCards.map(c => `
            <button class="match-item ${st.matchedIds.has(c.id) ? "matched" : ""} ${st.selectedWord === c.id ? "selected" : ""} ${st.wrongWord === c.id ? "wrong" : ""}"
              data-wm-word="${c.id}" ${st.matchedIds.has(c.id) ? "disabled" : ""}>
              ${c.term}
            </button>
          `).join("")}
        </div>
        <div class="match-col">
          ${st.shuffledDefs.map(c => `
            <button class="match-item ${st.matchedIds.has(c.id) ? "matched" : ""}"
              data-wm-def="${c.id}" ${st.matchedIds.has(c.id) ? "disabled" : ""}>
              ${c.def}
            </button>
          `).join("")}
        </div>
      </div>
    `;

    root.querySelectorAll("[data-wm-word]").forEach(b => b.addEventListener("click", () => {
      st.selectedWord = b.dataset.wmWord;
      st.wrongWord = null;
      renderWordMatch(root, cards, scopeKey);
    }));

    root.querySelectorAll("[data-wm-def]").forEach(b => b.addEventListener("click", () => {
      if (!st.selectedWord) return;
      if (st.selectedWord === b.dataset.wmDef) {
        st.matchedIds.add(b.dataset.wmDef);
        if (!state.masteredCards.includes(b.dataset.wmDef)) {
          state.masteredCards.push(b.dataset.wmDef);
          saveState();
        }
        st.selectedWord = null;
        st.wrongWord = null;
      } else {
        st.wrongWord = st.selectedWord;
        st.selectedWord = null;
      }
      renderWordMatch(root, cards, scopeKey);
    }));

    const nextR = document.getElementById("wmNextRound");
    if (nextR) nextR.addEventListener("click", () => {
      st.roundIdx += 1;
      st.matchedIds = new Set();
      st.selectedWord = null;
      st.wrongWord = null;
      st.shuffledDefs = shuffle(st.rounds[st.roundIdx]);
      renderWordMatch(root, cards, scopeKey);
    });

    document.getElementById("wmReset").addEventListener("click", () => {
      delete wordMatchStateByScope[scopeKey];
      renderWordMatch(root, cards, scopeKey);
    });
  }

  // ---------- DIAGRAM, FLASHCARDS, FLOWS, HOMEWORK ----------
  function buildDiagramSvg(key) {
    const diag = DATA.diagrams[key];
    let bg = "";
    if (key === "water") {
      bg = `
        <rect width="820" height="260" fill="#dbeafe"/>
        <path d="M0 245 Q200 220 350 250 L350 340 L0 340 Z" fill="#86efac"/>
        <path d="M0 285 Q320 265 550 295 L550 385 L0 385 Z" fill="#b45309" opacity="0.72"/>
        <rect x="0" y="380" width="820" height="80" fill="#1d4ed8" opacity="0.82"/>
        <path d="M470 260 L820 260 L820 385 L470 385 Z" fill="#0284c7"/>
        <ellipse cx="165" cy="185" rx="52" ry="42" fill="#15803d"/>
        <rect x="157" y="210" width="16" height="45" fill="#78350f"/>
        <ellipse cx="375" cy="80" rx="85" ry="34" fill="#cbd5e1"/>
        <circle cx="690" cy="65" r="40" fill="#facc15"/>
        <path d="M560 250 L560 140" stroke="#0369a1" stroke-width="4" stroke-dasharray="6 4"/>
        <path d="M165 140 C190 95 250 75 300 78" stroke="#0f766e" stroke-width="3.5" fill="none" stroke-dasharray="5 4"/>
        <path d="M390 120 L390 240" stroke="#1d4ed8" stroke-width="3.5" stroke-dasharray="6 5"/>
        <path d="M450 280 L555 305" stroke="#0284c7" stroke-width="4"/>
        <path d="M395 290 L395 380" stroke="#1e40af" stroke-width="4" stroke-dasharray="5 4"/>
        <text x="26" y="428" fill="#fff" font-size="14" font-weight="700">Groundwater (Aquifer)</text>
        <text x="680" y="315" fill="#fff" font-size="16" font-weight="700">Ocean</text>
      `;
    } else if (key === "carbon") {
      bg = `
        <rect width="820" height="220" fill="#e0f2fe"/>
        <path d="M0 210 L470 210 L470 460 L0 460 Z" fill="#92400e" opacity="0.82"/>
        <path d="M0 210 L470 210 L470 255 L0 255 Z" fill="#4ade80"/>
        <rect x="470" y="210" width="350" height="250" fill="#0284c7" opacity="0.86"/>
        <rect x="470" y="395" width="350" height="65" fill="#78716c"/>
        <rect x="90" y="330" width="190" height="32" rx="12" fill="#1e293b"/>
        <text x="120" y="351" fill="#f8fafc" font-size="12" font-weight="700">Coal / Oil / Gas</text>
        <rect x="245" y="135" width="60" height="75" fill="#64748b"/>
        <path d="M365 180 C365 120 430 90 475 80" stroke="#16a34a" stroke-width="3.5" fill="none"/>
        <path d="M465 120 C465 170 420 190 385 190" stroke="#dc2626" stroke-width="3.5" fill="none" stroke-dasharray="5 4"/>
        <text x="530" y="432" fill="#fff" font-size="13" font-weight="700">Limestone / CaCO₃ Sediment</text>
      `;
    } else if (key === "nitrogen") {
      bg = `
        <rect width="820" height="190" fill="#e0f2fe"/>
        <rect x="0" y="190" width="470" height="270" fill="#a16207" opacity="0.78"/>
        <rect x="0" y="190" width="470" height="42" fill="#22c55e"/>
        <rect x="470" y="190" width="350" height="270" fill="#0ea5e9" opacity="0.84"/>
        <path d="M220 75 C190 120 190 160 195 210" stroke="#7c3aed" stroke-width="3.5" fill="none"/>
        <path d="M240 370 C390 390 480 370 535 335" stroke="#dc2626" stroke-width="3.5" fill="none"/>
        <path d="M545 300 C560 210 530 130 485 90" stroke="#b91c1c" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>
        <text x="395" y="44" fill="#1e293b" font-size="14" font-weight="800">Atmosphere (78.08% N₂)</text>
        <text x="570" y="425" fill="#fff" font-size="13" font-weight="700">Aquatic Ecosystem</text>
      `;
    } else {
      bg = `
        <rect width="820" height="170" fill="#e0f2fe"/>
        <path d="M0 170 L180 70 L390 170 Z" fill="#78716c"/>
        <rect x="0" y="170" width="450" height="290" fill="#92400e" opacity="0.82"/>
        <rect x="0" y="170" width="450" height="40" fill="#4ade80"/>
        <rect x="450" y="170" width="370" height="290" fill="#0284c7" opacity="0.86"/>
        <rect x="450" y="400" width="370" height="60" fill="#57534e"/>
        <path d="M180 120 L270 200" stroke="#f59e0b" stroke-width="4"/>
        <path d="M350 285 L590 235" stroke="#38bdf8" stroke-width="3.5" fill="none"/>
        <path d="M555 390 C360 440 160 400 155 155" stroke="#f59e0b" stroke-width="3.5" fill="none" stroke-dasharray="6 5"/>
        <text x="480" y="435" fill="#fff" font-size="13" font-weight="700">Ocean Sediments (No Gas Phase!)</text>
      `;
    }

    const hotspotsSvg = diag.hotspots.map((h, idx) => {
      const isSolved = challengeSolved.has(h.id);
      const isActive = activeHotspotId === h.id;
      const showLabel = diagramMode === "explore" || isSolved;
      const fill = isSolved ? "#059669" : (isActive ? "#f59e0b" : "#0f172a");
      return `
        <g class="hotspot-node" data-hid="${h.id}" transform="translate(${h.x}, ${h.y})">
          <circle class="hotspot-circle ${isActive ? "active" : ""} ${isSolved ? "solved" : ""}" r="18" fill="${fill}" stroke="#ffffff" stroke-width="2.5"></circle>
          <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${idx + 1}</text>
          ${showLabel ? `
            <rect x="-76" y="22" width="152" height="22" rx="6" fill="rgba(255,255,255,0.95)" stroke="#cbd5e1"></rect>
            <text y="37" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">${h.label}</text>
          ` : `
            <rect x="-24" y="22" width="48" height="20" rx="6" fill="rgba(255,255,255,0.9)" stroke="#94a3b8"></rect>
            <text y="36" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">? #${idx + 1}</text>
          `}
        </g>
      `;
    }).join("");

    return `<svg class="diagram-svg" viewBox="${diag.viewBox}" role="img" aria-label="${diag.title}">${bg}${hotspotsSvg}</svg>`;
  }

  function renderSingleDiagram(root, key) {
    const diag = DATA.diagrams[key];
    if (!activeHotspotId || !diag.hotspots.some(h => h.id === activeHotspotId)) {
      activeHotspotId = diag.hotspots[0].id;
    }
    const activeSpot = diag.hotspots.find(h => h.id === activeHotspotId);

    root.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px">
        <span class="muted" style="font-size:0.88rem">${diag.title}</span>
        <div style="display:flex; gap:6px">
          <button class="btn btn-sm ${diagramMode === "explore" ? "btn-primary" : "btn-secondary"}" data-dm="explore">Click to Learn</button>
          <button class="btn btn-sm ${diagramMode === "challenge" ? "btn-primary" : "btn-secondary"}" data-dm="challenge">Test Diagram Labels</button>
        </div>
      </div>

      <div class="diagram-layout">
        <div>${buildDiagramSvg(key)}</div>
        <div class="diagram-info-box">
          ${diagramMode === "explore" ? `
            <span class="pill pill-accent">${activeSpot.badge}</span>
            <h4 style="margin:8px 0 6px">${activeSpot.label}</h4>
            <p style="margin:0; font-size:0.92rem">${activeSpot.info}</p>
            <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:6px">
              ${diag.hotspots.map((h, i) => `
                <button class="btn btn-sm ${h.id === activeHotspotId ? "btn-primary" : "btn-secondary"}" data-pnode="${h.id}">${i + 1}. ${h.label}</button>
              `).join("")}
            </div>
          ` : `
            <span class="pill pill-blue">Label Test (${challengeSolved.size}/${diag.hotspots.length})</span>
            <p class="muted" style="margin:6px 0 8px; font-size:0.84rem">1) Pick a label below, then 2) click its numbered pin on the picture.</p>
            <div class="challenge-bank">
              ${diag.hotspots.map(h => `
                <button class="challenge-chip ${challengeSolved.has(h.id) ? "done" : ""} ${challengeTargetLabelId === h.id ? "selected" : ""}"
                  data-clabel="${h.id}" ${challengeSolved.has(h.id) ? "disabled" : ""}>${h.label}</button>
              `).join("")}
            </div>
            <div id="challengeFeedback"></div>
            <button class="btn btn-sm btn-ghost" id="btnResetDiag">Reset Labels</button>
          `}
        </div>
      </div>
    `;

    root.querySelectorAll("[data-dm]").forEach(b => b.addEventListener("click", () => {
      diagramMode = b.dataset.dm;
      challengeSolved.clear();
      challengeTargetLabelId = null;
      renderSingleDiagram(root, key);
    }));
    root.querySelectorAll("[data-pnode]").forEach(b => b.addEventListener("click", () => {
      activeHotspotId = b.dataset.pnode;
      renderSingleDiagram(root, key);
    }));
    root.querySelectorAll("[data-clabel]").forEach(b => b.addEventListener("click", () => {
      challengeTargetLabelId = b.dataset.clabel;
      renderSingleDiagram(root, key);
    }));
    root.querySelectorAll(".hotspot-node").forEach(n => n.addEventListener("click", () => {
      const hid = n.dataset.hid;
      if (diagramMode === "explore") {
        activeHotspotId = hid;
        renderSingleDiagram(root, key);
      } else {
        if (!challengeTargetLabelId) {
          document.getElementById("challengeFeedback").innerHTML = `<div class="feedback-box bad">Pick a label from the list first!</div>`;
          return;
        }
        if (hid === challengeTargetLabelId) {
          challengeSolved.add(hid);
          challengeTargetLabelId = null;
          if (challengeSolved.size === diag.hotspots.length && !state.solvedDiagrams.includes(key)) {
            state.solvedDiagrams.push(key);
            saveState();
          }
          renderSingleDiagram(root, key);
        } else {
          document.getElementById("challengeFeedback").innerHTML = `<div class="feedback-box bad">Wrong pin — try another spot!</div>`;
        }
      }
    }));
    const rbtn = document.getElementById("btnResetDiag");
    if (rbtn) rbtn.addEventListener("click", () => {
      challengeSolved.clear();
      challengeTargetLabelId = null;
      renderSingleDiagram(root, key);
    });
  }

  function renderTopicFlashcards(root, cards) {
    if (!cards.length) { root.innerHTML = "<p class='muted'>No flashcards for this filter.</p>"; return; }
    const key = cards.length === DATA.flashcards.length ? "__all__" : activeTopicId;
    const idx = (fcIndexByTopic[key] || 0) % cards.length;
    const card = cards[idx];
    const mastered = state.masteredCards.includes(card.id);

    root.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.86rem" class="muted">
        <span>Card ${idx + 1} of ${cards.length}</span>
        <span>Mastered in this set: ${cards.filter(c => state.masteredCards.includes(c.id)).length}/${cards.length}</span>
      </div>
      <div class="flashcard" id="fcBox">
        <span class="pill ${mastered ? "pill-accent" : "pill-blue"}" style="margin-bottom:10px">
          ${fcFlipped ? "Answer" : (mastered ? "Mastered ✓ (click to flip)" : "Click card to reveal answer")}
        </span>
        ${fcFlipped ? `<div class="flashcard-def">${card.def}</div>` : `<div class="flashcard-term">${card.term}</div>`}
      </div>
      <div class="flashcard-actions">
        <div style="display:flex; gap:8px">
          <button class="btn btn-sm btn-secondary" id="fcPrev">← Prev</button>
          <button class="btn btn-sm btn-secondary" id="fcNext">Next →</button>
        </div>
        <div style="display:flex; gap:8px">
          <button class="btn btn-sm btn-ghost" id="fcNeed">Need Review</button>
          <button class="btn btn-sm btn-primary" id="fcGot">Got It ✓</button>
        </div>
      </div>
    `;

    document.getElementById("fcBox").addEventListener("click", () => {
      fcFlipped = !fcFlipped;
      renderTopicFlashcards(root, cards);
    });
    document.getElementById("fcPrev").addEventListener("click", () => {
      fcIndexByTopic[key] = (idx - 1 + cards.length) % cards.length;
      fcFlipped = false;
      renderTopicFlashcards(root, cards);
    });
    document.getElementById("fcNext").addEventListener("click", () => {
      fcIndexByTopic[key] = (idx + 1) % cards.length;
      fcFlipped = false;
      renderTopicFlashcards(root, cards);
    });
    document.getElementById("fcGot").addEventListener("click", () => {
      if (!state.masteredCards.includes(card.id)) state.masteredCards.push(card.id);
      saveState();
      fcIndexByTopic[key] = (idx + 1) % cards.length;
      fcFlipped = false;
      renderTopicFlashcards(root, cards);
    });
    document.getElementById("fcNeed").addEventListener("click", () => {
      state.masteredCards = state.masteredCards.filter(id => id !== card.id);
      saveState();
      fcIndexByTopic[key] = (idx + 1) % cards.length;
      fcFlipped = false;
      renderTopicFlashcards(root, cards);
    });
  }

  function initFlowOrder(chain) {
    if (!flowOrders[chain.id]) {
      const arr = shuffle(chain.steps.map((text, idx) => ({ text, idx })));
      flowOrders[chain.id] = { items: arr, checked: false };
    }
    return flowOrders[chain.id];
  }

  function renderTopicFlows(root, chains) {
    root.innerHTML = chains.map(chain => {
      const st = initFlowOrder(chain);
      const allRight = st.checked && st.items.every((it, pos) => it.idx === pos);
      return `
        <div style="margin-bottom:16px">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap">
            <strong>${chain.title}</strong>
            ${state.solvedFlows.includes(chain.id) ? `<span class="pill pill-accent">Mastered ✓</span>` : ""}
          </div>
          <div class="seq-slots">
            ${st.items.map((it, pos) => `
              <div class="seq-step ${st.checked ? (it.idx === pos ? "ok" : "bad") : ""}">
                <span><strong>${pos + 1}.</strong> ${it.text}</span>
                <div style="display:flex; gap:4px">
                  <button class="btn btn-sm btn-secondary" data-move="${chain.id}|${pos}|-1" ${pos === 0 ? "disabled" : ""}>↑</button>
                  <button class="btn btn-sm btn-secondary" data-move="${chain.id}|${pos}|1" ${pos === st.items.length - 1 ? "disabled" : ""}>↓</button>
                </div>
              </div>
            `).join("")}
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap">
            <button class="btn btn-sm btn-primary" data-cflow="${chain.id}">Check Order</button>
            <button class="btn btn-sm btn-ghost" data-sflow="${chain.id}">Shuffle</button>
            ${st.checked ? `<span style="font-weight:700; color:${allRight ? "var(--ok)" : "var(--bad)"}">${allRight ? "Correct order!" : "Highlighted steps are out of order."}</span>` : ""}
          </div>
        </div>
      `;
    }).join("");

    root.querySelectorAll("[data-move]").forEach(b => b.addEventListener("click", () => {
      const [id, p, d] = b.dataset.move.split("|");
      const pos = Number(p), dir = Number(d);
      const arr = flowOrders[id].items;
      [arr[pos], arr[pos + dir]] = [arr[pos + dir], arr[pos]];
      flowOrders[id].checked = false;
      renderTopicFlows(root, chains);
    }));
    root.querySelectorAll("[data-cflow]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.cflow;
      const st = flowOrders[id];
      st.checked = true;
      if (st.items.every((it, pos) => it.idx === pos) && !state.solvedFlows.includes(id)) {
        state.solvedFlows.push(id);
        saveState();
      }
      renderTopicFlows(root, chains);
    }));
    root.querySelectorAll("[data-sflow]").forEach(b => b.addEventListener("click", () => {
      delete flowOrders[b.dataset.sflow];
      renderTopicFlows(root, chains);
    }));
  }

  function renderHomeworkList(root, hws) {
    root.innerHTML = hws.map(hw => {
      const val = hwInputs[hw.id] || "";
      const lower = val.toLowerCase();
      const revealed = !!hwRevealed[hw.id];
      return `
        <div class="hw-card">
          <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap">
            <span class="pill pill-accent">Pg. 44 H.W. • ${hw.num}</span>
            <span class="muted" style="font-size:0.82rem">Keywords matched: ${hw.keywords.filter(k => lower.includes(k)).length}/${hw.keywords.length}</span>
          </div>
          <h4 style="margin:8px 0 4px">${hw.prompt}</h4>
          <textarea class="hw-textarea" data-hwin="${hw.id}" placeholder="Write your answer here to check key terms...">${val}</textarea>
          <div class="kw-chips">
            ${hw.keywords.map(k => `<span class="kw-chip ${lower.includes(k) ? "hit" : ""}">${k}</span>`).join("")}
          </div>
          <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-sm btn-primary" data-hwtog="${hw.id}">${revealed ? "Hide Model Answer" : "Show Model Answer"}</button>
            <button class="btn btn-sm btn-secondary" data-hwdone="${hw.id}">${state.hwDone.includes(hw.id) ? "Done ✓" : "Mark Done"}</button>
          </div>
          ${revealed ? `<div class="hw-model"><strong>Model Answer:</strong> ${hw.modelAnswer}</div>` : ""}
        </div>
      `;
    }).join("");

    root.querySelectorAll("[data-hwin]").forEach(ta => ta.addEventListener("input", () => {
      const id = ta.dataset.hwin;
      hwInputs[id] = ta.value;
      const hw = DATA.homeworkPg44.find(x => x.id === id);
      const lower = ta.value.toLowerCase();
      ta.closest(".hw-card").querySelectorAll(".kw-chip").forEach((c, i) => {
        c.classList.toggle("hit", lower.includes(hw.keywords[i]));
      });
    }));
    root.querySelectorAll("[data-hwtog]").forEach(b => b.addEventListener("click", () => {
      hwRevealed[b.dataset.hwtog] = !hwRevealed[b.dataset.hwtog];
      renderHomeworkList(root, hws);
    }));
    root.querySelectorAll("[data-hwdone]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.hwdone;
      if (!state.hwDone.includes(id)) state.hwDone.push(id);
      else state.hwDone = state.hwDone.filter(x => x !== id);
      saveState();
      renderHomeworkList(root, hws);
    }));
  }

  // ---------- VIEW 2: TEST ANY PART (QUIZ CENTER) ----------
  let activeQuiz = null;
  let activeSkillDrill = null; // null | 'formulas' | 'sorter' | 'homework' | 'wordmatch'
  let wordMatchFilter = "all";
  let matchState = { selectedFormula: null, matched: new Set(), shuffledMeanings: null, wrongFormula: null };
  let sorterDecisions = {};
  let customSelectedTopics = new Set(["water", "carbon"]);
  let customFormat = "both"; // 'both' | 'mcq' | 'tf'
  let customQuestionLimit = "all";

  function renderQuizView() {
    const root = document.getElementById("quizContainer");
    if (activeQuiz) { renderActiveQuiz(root); return; }
    if (activeSkillDrill) { renderSkillDrill(root); return; }

    const allQs = getAllQuestions("both");
    const tfCount = DATA.trueFalseQuestions.length;
    const slideCount = DATA.quizQuestions.filter(q => q.slideExact).length;

    root.innerHTML = `
      <div style="margin-bottom:18px">
        <h1 style="margin:0 0 4px; font-size:1.55rem">Pick Exactly What You Want to Test</h1>
        <p class="muted" style="margin:0">Any wrong answer automatically comes back later in the same quiz so you lock it in before finishing.</p>
      </div>

      <h3 style="margin:0 0 10px">1. Test One Specific Topic (MCQ + True/False)</h3>
      <div class="quiz-builder-grid">
        ${DATA.topics.map((t, idx) => {
          const qs = allQs.filter(q => q.topic === t.id);
          const ts = state.topicScores[t.id];
          return `
            <div class="pick-card">
              <div>
                <span class="pill pill-blue">Part ${idx + 1} • ${qs.length} Qs</span>
                <h3>${t.title}</h3>
                <p>${ts.total ? `Current accuracy: <strong>${Math.round((ts.right / ts.total) * 100)}%</strong>` : "Not tested yet"}</p>
              </div>
              <button class="btn btn-sm btn-primary" onclick="startQuiz('${t.id}', 'both')">Test This Part →</button>
            </div>
          `;
        }).join("")}
      </div>

      <h3 style="margin:22px 0 10px">2. Test by Question Type &amp; Matching</h3>
      <div class="quiz-builder-grid">
        <div class="pick-card">
          <div>
            <span class="pill pill-accent">True or False</span>
            <h3>True / False Blitz (${tfCount} Qs)</h3>
            <p>Quickly catch common traps across all 5 parts.</p>
          </div>
          <button class="btn btn-sm btn-primary" onclick="startQuiz('all', 'tf')">Start True / False</button>
        </div>

        <div class="pick-card">
          <div>
            <span class="pill pill-blue">25 Vocabulary Terms</span>
            <h3>Match Word &amp; Definition</h3>
            <p>Match key words to their definitions (all terms or by topic).</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="openSkillDrill('wordmatch')">Play Word Match</button>
        </div>

        <div class="pick-card">
          <div>
            <span class="pill pill-accent">Pages 19–23</span>
            <h3>Teacher Slide Quiz (${slideCount} Qs)</h3>
            <p>The exact 5 questions from the end of your teacher's slides.</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="startQuiz('slide', 'mcq')">Start Slide Quiz</button>
        </div>

        <div class="pick-card">
          <div>
            <span class="pill pill-blue">9 Formulas</span>
            <h3>Chemical Formula Match</h3>
            <p>Match N₂, NH₄⁺, NH₃, NO₂⁻, NO₃⁻, HCO₃⁻, CaCO₃, C₆H₁₂O₆, PO₄³⁻.</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="openSkillDrill('formulas')">Test Formulas</button>
        </div>

        <div class="pick-card">
          <div>
            <span class="pill pill-blue">10 Processes</span>
            <h3>Short-Term vs Long-Term</h3>
            <p>Sort fast biotic processes vs slow rock/fossil-fuel processes.</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="openSkillDrill('sorter')">Test Classification</button>
        </div>

        <div class="pick-card">
          <div>
            <span class="pill pill-blue">Pg. 44 H.W.</span>
            <h3>Written Homework (6 Qs)</h3>
            <p>Practice all 6 Pg. 44 questions with keyword checks.</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="openSkillDrill('homework')">Test Homework</button>
        </div>

        <div class="pick-card">
          <div>
            <span class="pill pill-warn">Missed Queue</span>
            <h3>Drill Missed (${state.missedIds.length})</h3>
            <p>Only questions you got wrong earlier until your queue hits 0.</p>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="startQuiz('missed', 'both')" ${state.missedIds.length === 0 ? "disabled" : ""}>Drill Missed</button>
        </div>

        <div class="pick-card" style="border-color:var(--accent)">
          <div>
            <span class="pill pill-accent">Everything</span>
            <h3>Full Exam (${allQs.length} Qs)</h3>
            <p>All MCQs + True/False across all 5 parts.</p>
          </div>
          <button class="btn btn-sm btn-primary" onclick="startQuiz('all', 'both')">Start Full Exam</button>
        </div>
      </div>

      <div class="custom-mix-box">
        <h3 style="margin:0 0 4px">3. Build a Custom Quiz (Mix Any Topics &amp; Format)</h3>
        <p class="muted" style="margin:0; font-size:0.88rem">Check only the parts you want to be tested on:</p>
        <div class="check-grid">
          ${DATA.topics.map(t => {
            const count = allQs.filter(q => q.topic === t.id).length;
            return `
              <label class="check-pill">
                <input type="checkbox" value="${t.id}" ${customSelectedTopics.has(t.id) ? "checked" : ""} data-mix-topic />
                <span>${t.title} (${count} Qs)</span>
              </label>
            `;
          }).join("")}
        </div>
        <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap">
          <label style="font-size:0.88rem; font-weight:600">
            Format:
            <select id="mixFormatSelect" style="padding:7px 10px; border-radius:8px; border:1px solid var(--border); font-family:inherit; margin-left:6px">
              <option value="both" ${customFormat === "both" ? "selected" : ""}>Multiple Choice + True/False</option>
              <option value="mcq" ${customFormat === "mcq" ? "selected" : ""}>Multiple Choice Only</option>
              <option value="tf" ${customFormat === "tf" ? "selected" : ""}>True / False Only</option>
            </select>
          </label>
          <label style="font-size:0.88rem; font-weight:600">
            Length:
            <select id="mixLimitSelect" style="padding:7px 10px; border-radius:8px; border:1px solid var(--border); font-family:inherit; margin-left:6px">
              <option value="all" ${customQuestionLimit === "all" ? "selected" : ""}>All matching questions</option>
              <option value="5" ${customQuestionLimit === "5" ? "selected" : ""}>Quick 5 questions</option>
              <option value="10" ${customQuestionLimit === "10" ? "selected" : ""}>10 questions</option>
            </select>
          </label>
          <button class="btn btn-primary" id="btnStartCustomMix">Start Custom Quiz →</button>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-mix-topic]").forEach(cb => cb.addEventListener("change", () => {
      if (cb.checked) customSelectedTopics.add(cb.value);
      else customSelectedTopics.delete(cb.value);
    }));
    document.getElementById("mixFormatSelect").addEventListener("change", e => {
      customFormat = e.target.value;
    });
    document.getElementById("mixLimitSelect").addEventListener("change", e => {
      customQuestionLimit = e.target.value;
    });
    document.getElementById("btnStartCustomMix").addEventListener("click", () => {
      if (customSelectedTopics.size === 0) {
        alert("Select at least 1 topic above!");
        return;
      }
      let pool = shuffle(getAllQuestions(customFormat).filter(q => customSelectedTopics.has(q.topic)));
      if (customQuestionLimit !== "all") pool = pool.slice(0, Number(customQuestionLimit));
      launchQuizObject(`Custom Mix (${customSelectedTopics.size} parts)`, "custom", pool);
    });
  }

  window.openSkillDrill = function (skill) {
    activeSkillDrill = skill;
    switchView("quiz");
  };

  function renderSkillDrill(root) {
    const backBar = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px">
        <button class="btn btn-sm btn-secondary" id="btnBackQuizCenter">← Back to Test Any Part</button>
      </div>
    `;

    if (activeSkillDrill === "wordmatch") {
      const filteredCards = wordMatchFilter === "all"
        ? DATA.flashcards
        : DATA.flashcards.filter(c => c.topic === wordMatchFilter);
      root.innerHTML = backBar + `
        <div class="step-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px">
            <h2 style="margin:0">Match Word &amp; Definition</h2>
            <div class="mini-tabs" style="margin:0">
              <button class="mini-tab ${wordMatchFilter === "all" ? "active" : ""}" data-wmf="all">All (${DATA.flashcards.length})</button>
              ${DATA.topics.map(t => `
                <button class="mini-tab ${wordMatchFilter === t.id ? "active" : ""}" data-wmf="${t.id}">${t.title}</button>
              `).join("")}
            </div>
          </div>
          <div id="wmMount"></div>
        </div>
      `;
      root.querySelectorAll("[data-wmf]").forEach(b => b.addEventListener("click", () => {
        wordMatchFilter = b.dataset.wmf;
        renderSkillDrill(root);
      }));
      renderWordMatch(document.getElementById("wmMount"), filteredCards, `drill_${wordMatchFilter}`);
    } else if (activeSkillDrill === "formulas") {
      if (!matchState.shuffledMeanings) matchState.shuffledMeanings = shuffle(DATA.formulaMatches);
      root.innerHTML = backBar + `
        <div class="step-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px">
            <div>
              <h2 style="margin:0">Chemical Formulas Match (${matchState.matched.size}/${DATA.formulaMatches.length})</h2>
              <p class="muted" style="margin:4px 0 0; font-size:0.88rem">Click a formula on the left, then click what it means on the right.</p>
            </div>
            <button class="btn btn-sm btn-ghost" id="btnResetMatch">Reset</button>
          </div>
          <div class="match-grid">
            <div class="match-col">
              ${DATA.formulaMatches.map(m => `
                <button class="match-item ${matchState.matched.has(m.formula) ? "matched" : ""} ${matchState.selectedFormula === m.formula ? "selected" : ""} ${matchState.wrongFormula === m.formula ? "wrong" : ""}"
                  data-mf="${m.formula}" ${matchState.matched.has(m.formula) ? "disabled" : ""}><code>${m.formula}</code></button>
              `).join("")}
            </div>
            <div class="match-col">
              ${matchState.shuffledMeanings.map(m => `
                <button class="match-item ${matchState.matched.has(m.formula) ? "matched" : ""}"
                  data-mm="${m.formula}" ${matchState.matched.has(m.formula) ? "disabled" : ""}>${m.meaning}</button>
              `).join("")}
            </div>
          </div>
        </div>
      `;
      root.querySelectorAll("[data-mf]").forEach(b => b.addEventListener("click", () => {
        matchState.selectedFormula = b.dataset.mf;
        matchState.wrongFormula = null;
        renderSkillDrill(root);
      }));
      root.querySelectorAll("[data-mm]").forEach(b => b.addEventListener("click", () => {
        if (!matchState.selectedFormula) return;
        if (matchState.selectedFormula === b.dataset.mm) {
          matchState.matched.add(b.dataset.mm);
          matchState.selectedFormula = null;
          matchState.wrongFormula = null;
        } else {
          matchState.wrongFormula = matchState.selectedFormula;
          matchState.selectedFormula = null;
        }
        renderSkillDrill(root);
      }));
      document.getElementById("btnResetMatch").addEventListener("click", () => {
        matchState = { selectedFormula: null, matched: new Set(), shuffledMeanings: null, wrongFormula: null };
        renderSkillDrill(root);
      });
    } else if (activeSkillDrill === "sorter") {
      const score = DATA.sorterItems.filter(s => sorterDecisions[s.id] === s.category).length;
      root.innerHTML = backBar + `
        <div class="step-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px">
            <div>
              <h2 style="margin:0">Short-Term vs. Long-Term Sorter (${score}/${DATA.sorterItems.length})</h2>
              <p class="muted" style="margin:4px 0 0; font-size:0.88rem">Decide if each process is Short-Term (fast/biotic) or Long-Term (slow/rocks/fossil fuels).</p>
            </div>
            <button class="btn btn-sm btn-ghost" id="btnResetSorter">Reset</button>
          </div>
          <div class="seq-slots">
            ${DATA.sorterItems.map(it => {
              const pick = sorterDecisions[it.id];
              return `
                <div class="seq-step ${pick ? (pick === it.category ? "ok" : "bad") : ""}">
                  <div>
                    <div style="font-weight:600">${it.text}</div>
                    ${pick ? `<div style="font-size:0.82rem; margin-top:4px">${it.explain}</div>` : ""}
                  </div>
                  <div style="display:flex; gap:6px; flex-shrink:0">
                    <button class="btn btn-sm ${pick === "short" ? "btn-primary" : "btn-secondary"}" data-sort="${it.id}|short">Short-Term</button>
                    <button class="btn btn-sm ${pick === "long" ? "btn-primary" : "btn-secondary"}" data-sort="${it.id}|long">Long-Term</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
      root.querySelectorAll("[data-sort]").forEach(b => b.addEventListener("click", () => {
        const [id, cat] = b.dataset.sort.split("|");
        sorterDecisions[id] = cat;
        renderSkillDrill(root);
      }));
      document.getElementById("btnResetSorter").addEventListener("click", () => {
        sorterDecisions = {};
        renderSkillDrill(root);
      });
    } else if (activeSkillDrill === "homework") {
      root.innerHTML = backBar + `<div class="step-card"><h2 style="margin:0 0 12px">Pg. 44 Homework Self-Test (Questions 1–6)</h2><div id="hwDrillMount"></div></div>`;
      renderHomeworkList(document.getElementById("hwDrillMount"), DATA.homeworkPg44);
    }

    document.getElementById("btnBackQuizCenter").addEventListener("click", () => {
      activeSkillDrill = null;
      renderQuizView();
    });
  }

  function launchQuizObject(label, mode, rawPool, format = "both") {
    const queue = rawPool.map(q => prepareQuizQuestion(q, false, 0));
    activeQuiz = {
      label,
      mode,
      format,
      initialIds: rawPool.map(q => q.id),
      queue,
      index: 0,
      answers: {},       // keyed by instanceId
      checked: {},       // keyed by instanceId
      firstTryRight: {}, // keyed by base question id
      retryCounts: {},   // keyed by base question id
      finished: false
    };
    switchView("quiz");
  }

  window.startQuiz = function (mode, format = "both") {
    activeSkillDrill = null;
    let pool = [];
    let label = "";
    const allQs = getAllQuestions(format);

    if (mode === "all") {
      pool = shuffle(allQs);
      label = format === "tf" ? "True / False Blitz" : "Full Lesson Exam";
    } else if (mode === "slide") {
      pool = DATA.quizQuestions.filter(q => q.slideExact).map(q => ({ ...q, type: "mcq" }));
      label = "Teacher Slide Quiz (Pages 19–23)";
    } else if (mode === "missed") {
      pool = shuffle(getAllQuestions("both").filter(q => state.missedIds.includes(q.id)));
      label = "Missed Questions Drill";
    } else {
      pool = shuffle(allQs.filter(q => q.topic === mode));
      const t = DATA.topics.find(x => x.id === mode);
      label = t ? t.title : mode;
    }

    launchQuizObject(label, mode, pool, format);
  };

  function renderActiveQuiz(root) {
    const qz = activeQuiz;
    if (qz.finished) {
      const uniqueCount = qz.initialIds.length;
      const firstRightCount = qz.initialIds.filter(id => qz.firstTryRight[id] === true).length;
      const pct = uniqueCount ? Math.round((firstRightCount / uniqueCount) * 100) : 100;
      const totalRetries = qz.queue.length - uniqueCount;

      root.innerHTML = `
        <div class="quiz-shell">
          <div class="quiz-q-card" style="text-align:center">
            <span class="pill pill-accent">${qz.label} Complete</span>
            <h1 style="font-size:2.5rem; margin:10px 0 4px; color:var(--accent)">${pct}%</h1>
            <p class="muted" style="margin:0 0 8px">First-try score: <strong>${firstRightCount} out of ${uniqueCount}</strong></p>
            <p style="margin:0 0 18px; font-size:0.9rem; color:var(--ok); font-weight:600">
              ${totalRetries > 0 ? `All ${totalRetries} missed attempt(s) came back and were passed! ✓` : "Clean sweep — zero missed questions! ✓"}
            </p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap">
              <button class="btn btn-primary" id="btnRetry">Retake This Part</button>
              <button class="btn btn-secondary" id="btnPickAnother">Pick Another Part</button>
            </div>
          </div>

          <div style="margin-top:18px; display:flex; flex-direction:column; gap:12px">
            ${qz.initialIds.map((baseId, i) => {
              const q = qz.queue.find(item => item.id === baseId);
              const ok = qz.firstTryRight[baseId];
              const ansText = q.type === "tf" ? (q.answer ? "True" : "False") : q.options[q.answer];
              return `
                <div class="quiz-q-card">
                  <div style="font-weight:700; color:${ok ? "var(--ok)" : "var(--warn)"}; margin-bottom:4px">
                    Q${i + 1}: ${ok ? "Correct on 1st Try ✓" : "Missed first, then passed on retry ↻"}
                  </div>
                  <div style="font-weight:600; margin-bottom:6px">${q.q}</div>
                  <div style="font-size:0.88rem"><strong>Answer:</strong> ${ansText}</div>
                  <div class="muted" style="font-size:0.85rem; margin-top:4px">${q.explain}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;

      document.getElementById("btnRetry").addEventListener("click", () => {
        const m = qz.mode;
        const fmt = qz.format;
        if (m === "custom") {
          const basePool = shuffle(getAllQuestions(fmt).filter(q => qz.initialIds.includes(q.id)));
          launchQuizObject(qz.label, "custom", basePool, fmt);
        } else {
          activeQuiz = null;
          startQuiz(m, fmt);
        }
      });
      document.getElementById("btnPickAnother").addEventListener("click", () => {
        activeQuiz = null;
        renderQuizView();
      });
      return;
    }

    const q = qz.queue[qz.index];
    const picked = qz.answers[q.instanceId];
    const isChecked = !!qz.checked[q.instanceId];
    const letters = ["A", "B", "C", "D"];
    const isCorrect = picked === q.answer;

    root.innerHTML = `
      <div class="quiz-shell">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:10px; flex-wrap:wrap">
          <div>
            <strong>${qz.label}</strong>
            <span class="muted"> • Question ${qz.index + 1} of ${qz.queue.length}</span>
          </div>
          <button class="btn btn-sm btn-ghost" id="btnExitQuiz">← Pick Another Part</button>
        </div>

        <div class="progress-bar" style="margin-bottom:16px">
          <div class="progress-fill" style="width:${((qz.index + 1) / qz.queue.length) * 100}%; background:var(--accent)"></div>
        </div>

        <div class="quiz-q-card">
          <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap">
            ${isChecked ? `<span class="pill pill-blue">${q.topic.toUpperCase()}</span>` : ""}
            <span class="pill ${q.type === "tf" ? "pill-accent" : "pill-blue"}">${q.type === "tf" ? "True / False" : "Multiple Choice"}</span>
            ${q.slideExact ? `<span class="pill pill-accent">Exact Slide Q#${q.slideNum}</span>` : ""}
            ${q.isRetry ? `<span class="pill pill-warn">Second Chance — Missed Earlier</span>` : ""}
          </div>

          <h2 style="margin:0 0 10px; font-size:1.18rem">${q.q}</h2>

          ${q.type === "tf" ? `
            <div class="tf-options">
              ${[true, false].map(val => {
                let cls = "";
                if (isChecked) {
                  if (val === q.answer) cls = "correct";
                  else if (val === picked) cls = "incorrect";
                }
                return `
                  <button class="tf-btn ${cls}" data-tf="${val}" ${isChecked ? "disabled" : ""}>
                    ${val ? "TRUE" : "FALSE"}
                  </button>
                `;
              }).join("")}
            </div>
          ` : `
            <div class="quiz-options">
              ${q.options.map((opt, idx) => {
                let cls = "";
                if (isChecked) {
                  if (idx === q.answer) cls = "correct";
                  else if (idx === picked) cls = "incorrect";
                }
                return `
                  <button class="quiz-opt ${cls}" data-opt="${idx}" ${isChecked ? "disabled" : ""}>
                    <span class="opt-letter">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join("")}
            </div>
          `}

          ${isChecked ? `
            <div class="feedback-box ${isCorrect ? "ok" : "bad"}">
              <strong>${isCorrect ? "Correct!" : "Incorrect."}</strong> ${q.explain}
            </div>
            ${!isCorrect ? `
              <div class="retry-notice">
                ↻ Added back later in this quiz so you can try it again!
              </div>
            ` : ""}
          ` : ""}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; gap:10px">
            <button class="btn btn-secondary" id="btnPrevQ" ${qz.index === 0 ? "disabled" : ""}>← Prev</button>
            ${isChecked
              ? `<button class="btn btn-primary" id="btnNextQ">${qz.index === qz.queue.length - 1 ? "Finish Quiz" : "Next →"}</button>`
              : `<span class="muted" style="font-size:0.84rem">Select an answer to check</span>`
            }
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnExitQuiz").addEventListener("click", () => {
      activeQuiz = null;
      renderQuizView();
    });

    function handleAnswer(val) {
      qz.answers[q.instanceId] = val;
      qz.checked[q.instanceId] = true;
      const right = val === q.answer;

      if (qz.firstTryRight[q.id] === undefined) {
        qz.firstTryRight[q.id] = right;
      }

      const ts = state.topicScores[q.topic];
      if (ts && !q.isRetry) {
        ts.total += 1;
        if (right) ts.right += 1;
      }

      if (right) {
        state.streak += 1;
        state.missedIds = state.missedIds.filter(id => id !== q.id);
      } else {
        state.streak = 0;
        if (!state.missedIds.includes(q.id)) state.missedIds.push(q.id);
        // Re-queue this question later in the current quiz!
        const rc = (qz.retryCounts[q.id] || 0) + 1;
        qz.retryCounts[q.id] = rc;
        // Find base raw question so options re-shuffle on retry
        const baseRaw = getAllQuestions("both").find(item => item.id === q.id) || q;
        const retryItem = prepareQuizQuestion(baseRaw, true, rc);
        // Place 3 questions ahead or at end if fewer than 3 remain
        const insertAt = Math.min(qz.queue.length, qz.index + 4);
        qz.queue.splice(insertAt, 0, retryItem);
      }

      saveState();
      renderActiveQuiz(root);
    }

    root.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => {
      handleAnswer(Number(b.dataset.opt));
    }));
    root.querySelectorAll("[data-tf]").forEach(b => b.addEventListener("click", () => {
      handleAnswer(b.dataset.tf === "true");
    }));

    document.getElementById("btnPrevQ").addEventListener("click", () => {
      if (qz.index > 0) { qz.index -= 1; renderActiveQuiz(root); }
    });
    const nextBtn = document.getElementById("btnNextQ");
    if (nextBtn) nextBtn.addEventListener("click", () => {
      if (qz.index < qz.queue.length - 1) {
        qz.index += 1;
        renderActiveQuiz(root);
      } else {
        qz.finished = true;
        const uniqueCount = qz.initialIds.length;
        const firstRightCount = qz.initialIds.filter(id => qz.firstTryRight[id] === true).length;
        const pct = uniqueCount ? Math.round((firstRightCount / uniqueCount) * 100) : 100;
        state.quizzesCompleted += 1;
        if (state.bestScore === null || pct > state.bestScore) state.bestScore = pct;
        saveState();
        renderActiveQuiz(root);
      }
    });
  }

  // ---------- VIEW 3: QUICK CHEAT SHEET ----------
  function renderCheatSheet() {
    const root = document.getElementById("sheetContainer");
    root.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:18px">
        <div>
          <h1 style="margin:0 0 4px; font-size:1.55rem">One-Page Cheat Sheet</h1>
          <p class="muted" style="margin:0">Every "Easy Flow to Memorize", equation, Pg. 44 Homework answer, and teacher video link.</p>
        </div>
        <button class="btn btn-sm btn-ghost" id="btnResetAll" style="color:var(--bad)">Reset Progress</button>
      </div>

      <div class="step-card">
        <h3 style="margin:0 0 10px">Must-Know Equations &amp; Percentages</h3>
        <ul class="note-list">
          <li><strong>Photosynthesis:</strong> <code>6CO₂ + 6H₂O —(light energy)→ C₆H₁₂O₆ + 6O₂</code></li>
          <li><strong>Cellular Respiration:</strong> <code>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP)</code></li>
          <li><strong>Water Vapor Split:</strong> ~90% Evaporation (oceans/lakes/rivers) + ~10% Transpiration (plants)</li>
          <li><strong>Atmosphere Gases:</strong> 78.08% Nitrogen (N₂) • 20.95% Oxygen (O₂) • 0.93% Argon • 0.038% CO₂</li>
        </ul>
      </div>

      <div class="step-card">
        <h3 style="margin:0 0 12px">All "Easy Flow to Memorize" Chains</h3>
        ${DATA.flowChains.map(c => `
          <div style="margin-bottom:12px">
            <strong style="font-size:0.92rem">${c.title}</strong>
            ${renderFlowPills(c.steps.join(" → "))}
          </div>
        `).join("")}
      </div>

      <div class="step-card">
        <h3 style="margin:0 0 12px">Pg. 44 Homework Questions &amp; Answers (1–6)</h3>
        ${DATA.homeworkPg44.map(hw => `
          <div style="padding:10px 0; border-bottom:1px solid var(--border)">
            <div style="font-weight:700">${hw.num}: ${hw.prompt}</div>
            <div class="muted" style="margin-top:4px; font-size:0.92rem">${hw.modelAnswer}</div>
          </div>
        `).join("")}
      </div>

      <div class="step-card">
        <h3 style="margin:0 0 12px">All 8 Teacher Slide Video Links</h3>
        <div class="video-grid">
          ${DATA.videoLinks.map(v => `
            <a class="video-link-card" href="${v.url}" target="_blank" rel="noopener noreferrer">
              <span>${v.title}</span>
              <span style="color:var(--accent)">Watch ↗</span>
            </a>
          `).join("")}
        </div>
      </div>
    `;

    document.getElementById("btnResetAll").addEventListener("click", () => {
      if (confirm("Reset all saved quiz scores and progress?")) {
        state = structuredClone(defaultState);
        saveState();
        renderCheatSheet();
      }
    });
  }

  // Initial render
  renderLearnView();
})();
