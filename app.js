// Interactive application logic for Grade 9 Biology — Cycling of Matter Mastery Hub

(function () {
  const DATA = window.BIO_DATA;
  const STORAGE_KEY = "bio_g9_cycling_matter_v1";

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

  // ---------- NAVIGATION ----------
  window.switchView = function (viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "notes") renderNotes();
    if (viewName === "cycles") renderCycleLab();
    if (viewName === "practice") renderPractice();
    if (viewName === "quiz") renderQuizHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.getElementById("brandHome").addEventListener("click", () => switchView("dashboard"));

  // ---------- DASHBOARD ----------
  function computeOverallReadiness() {
    const qRight = Object.values(state.topicScores).reduce((a, b) => a + b.right, 0);
    const qTotal = Object.values(state.topicScores).reduce((a, b) => a + b.total, 0);
    const quizAcc = qTotal > 0 ? (qRight / qTotal) * 100 : 0;

    const cardPct = (state.masteredCards.length / DATA.flashcards.length) * 100;
    const flowPct = (state.solvedFlows.length / DATA.flowChains.length) * 100;
    const diagPct = (state.solvedDiagrams.length / 4) * 100;
    const hwPct = (state.hwDone.length / DATA.homeworkPg44.length) * 100;

    const readiness = Math.round(quizAcc * 0.45 + cardPct * 0.2 + flowPct * 0.15 + diagPct * 0.1 + hwPct * 0.1);
    return Math.min(100, readiness);
  }

  function renderDashboard() {
    document.getElementById("overallMastery").textContent = computeOverallReadiness() + "%";
    document.getElementById("passCount").textContent = state.quizzesCompleted;
    document.getElementById("bestScore").textContent = state.bestScore === null ? "—" : state.bestScore + "%";
    document.getElementById("streakCount").textContent = state.streak;
    document.getElementById("missedCountHero").textContent = state.missedIds.length;
    const missedBtn = document.getElementById("btnHeroMissed");
    missedBtn.disabled = state.missedIds.length === 0;

    const grid = document.getElementById("topicCards");
    grid.innerHTML = DATA.topics.map(t => {
      const ts = state.topicScores[t.id] || { right: 0, total: 0 };
      const pct = ts.total > 0 ? Math.round((ts.right / ts.total) * 100) : 0;
      return `
        <div class="topic-card" onclick="openTopicNotes('${t.id}')">
          <div>
            <div class="topic-badge" style="color:${t.color}">${t.badge}</div>
            <h3>${t.title}</h3>
            <p>${t.subtitle}</p>
          </div>
          <div>
            <div class="topic-pages">${t.pages} • Quiz Accuracy: ${ts.total ? pct + "%" : "Not tested yet"}</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width:${pct}%; background:${t.color}"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    const vGrid = document.getElementById("videoLinksGrid");
    vGrid.innerHTML = DATA.videoLinks.map(v => `
      <a class="video-link-card" href="${v.url}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="video-title">${v.title}</div>
          <div class="video-tag">${v.topic} cycle</div>
        </div>
        <span class="video-play">Watch ↗</span>
      </a>
    `).join("");
  }

  window.openTopicNotes = function (topicId) {
    notesFilter = topicId;
    switchView("notes");
    document.querySelectorAll("#notesFilterTabs .subtab").forEach(b => {
      b.classList.toggle("active", b.dataset.filter === topicId);
    });
    renderNotes();
  };

  document.getElementById("btnResetProgress").addEventListener("click", () => {
    if (confirm("Reset all quiz scores, flashcards, and progress?")) {
      state = structuredClone(defaultState);
      saveState();
      renderDashboard();
    }
  });

  // ---------- STUDY NOTES ----------
  let notesFilter = "all";
  document.querySelectorAll("#notesFilterTabs .subtab").forEach(btn => {
    btn.addEventListener("click", () => {
      notesFilter = btn.dataset.filter;
      document.querySelectorAll("#notesFilterTabs .subtab").forEach(b => b.classList.toggle("active", b === btn));
      renderNotes();
    });
  });

  function renderNotes() {
    const items = notesFilter === "all" ? DATA.cramNotes : DATA.cramNotes.filter(n => n.topic === notesFilter);
    document.getElementById("atmBanner").style.display = (notesFilter === "all" || notesFilter === "nitrogen") ? "block" : "none";
    document.getElementById("notesGrid").innerHTML = items.map(n => `
      <article class="cram-card">
        <div class="cram-tag">${n.tag}</div>
        <h3>${n.title}</h3>
        <ul class="cram-list">
          ${n.points.map(p => `<li>${p}</li>`).join("")}
        </ul>
        ${n.flow ? `<div class="flow-box"><strong>Easy Flow to Memorize:</strong><br>${n.flow}</div>` : ""}
        ${n.trap ? `<div class="trap-box"><strong>Exam Key / Trap:</strong> ${n.trap}</div>` : ""}
      </article>
    `).join("");
  }

  // ---------- INTERACTIVE CYCLE LAB ----------
  let cycleLabMode = "diagrams";
  let activeDiagramKey = "water";
  let diagramMode = "explore"; // 'explore' | 'challenge'
  let activeHotspotId = null;
  let challengeTargetLabelId = null;
  let challengeSolved = new Set();

  document.querySelectorAll("#cycleLabTabs .subtab").forEach(btn => {
    btn.addEventListener("click", () => {
      cycleLabMode = btn.dataset.cmode;
      document.querySelectorAll("#cycleLabTabs .subtab").forEach(b => b.classList.toggle("active", b === btn));
      renderCycleLab();
    });
  });

  function renderCycleLab() {
    const root = document.getElementById("cycleLabContainer");
    if (cycleLabMode === "diagrams") renderDiagramStudio(root);
    else if (cycleLabMode === "sequencer") renderFlowSequencer(root);
    else renderFormulaMatcher(root);
  }

  function buildDiagramSvg(key) {
    const diag = DATA.diagrams[key];
    let bg = "";

    if (key === "water") {
      bg = `
        <defs>
          <linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient>
          <linearGradient id="seaW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
        </defs>
        <rect width="820" height="260" fill="url(#skyW)"/>
        <path d="M0 245 Q200 220 350 250 L350 340 L0 340 Z" fill="#86efac"/>
        <path d="M0 285 Q320 265 550 295 L550 385 L0 385 Z" fill="#b45309" opacity="0.72"/>
        <rect x="0" y="380" width="820" height="80" fill="#1d4ed8" opacity="0.82"/>
        <path d="M470 260 L820 260 L820 385 L470 385 Z" fill="url(#seaW)"/>
        <ellipse cx="165" cy="185" rx="52" ry="42" fill="#15803d"/>
        <rect x="157" y="210" width="16" height="45" fill="#78350f"/>
        <ellipse cx="375" cy="80" rx="85" ry="34" fill="#cbd5e1"/>
        <ellipse cx="425" cy="88" rx="68" ry="28" fill="#94a3b8"/>
        <circle cx="690" cy="65" r="40" fill="#facc15"/>
        <path d="M560 250 C560 205 560 175 560 140" stroke="#0369a1" stroke-width="4" fill="none" stroke-dasharray="6 4"/>
        <path d="M165 140 C190 95 250 75 300 78" stroke="#0f766e" stroke-width="3.5" fill="none" stroke-dasharray="5 4"/>
        <path d="M390 120 L390 240" stroke="#1d4ed8" stroke-width="3.5" stroke-dasharray="6 5"/>
        <path d="M450 280 L555 305" stroke="#0284c7" stroke-width="4" fill="none"/>
        <path d="M395 290 L395 380" stroke="#1e40af" stroke-width="4" stroke-dasharray="5 4"/>
        <text x="26" y="428" fill="#fff" font-size="14" font-weight="700">Groundwater (Aquifer)</text>
        <text x="680" y="315" fill="#fff" font-size="16" font-weight="700">Ocean</text>
        <text x="125" y="268" fill="#14532d" font-size="13" font-weight="700">Forest / Plants</text>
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
        <rect x="255" y="95" width="16" height="40" fill="#475569"/>
        <path d="M365 180 C365 120 430 90 475 80" stroke="#16a34a" stroke-width="3.5" fill="none"/>
        <path d="M465 120 C465 170 420 190 385 190" stroke="#dc2626" stroke-width="3.5" fill="none" stroke-dasharray="5 4"/>
        <path d="M555 95 C610 130 630 175 640 220" stroke="#0f172a" stroke-width="3" fill="none"/>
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
        <path d="M635 265 L615 365" stroke="#1e293b" stroke-width="3.5" fill="none"/>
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
            <rect x="-76" y="22" width="152" height="22" rx="6" fill="rgba(255,255,255,0.94)" stroke="#cbd5e1"></rect>
            <text y="37" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">${h.label}</text>
          ` : `
            <rect x="-26" y="22" width="52" height="20" rx="6" fill="rgba(255,255,255,0.9)" stroke="#94a3b8"></rect>
            <text y="36" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">? #${idx + 1}</text>
          `}
        </g>
      `;
    }).join("");

    return `<svg class="diagram-svg" viewBox="${diag.viewBox}" role="img" aria-label="${diag.title}">${bg}${hotspotsSvg}</svg>`;
  }

  function renderDiagramStudio(root) {
    const diag = DATA.diagrams[activeDiagramKey];
    if (!activeHotspotId || !diag.hotspots.some(h => h.id === activeHotspotId)) {
      activeHotspotId = diag.hotspots[0].id;
    }
    const activeSpot = diag.hotspots.find(h => h.id === activeHotspotId);

    root.innerHTML = `
      <div class="diagram-toolbar">
        <div class="subtabs">
          ${["water", "carbon", "nitrogen", "phosphorus"].map(k => `
            <button class="subtab ${activeDiagramKey === k ? "active" : ""}" data-dkey="${k}">
              ${k === "carbon" ? "Carbon & O₂" : k.charAt(0).toUpperCase() + k.slice(1)} Cycle
              ${state.solvedDiagrams.includes(k) ? " ✓" : ""}
            </button>
          `).join("")}
        </div>
        <div class="subtabs">
          <button class="subtab ${diagramMode === "explore" ? "active" : ""}" data-dmode="explore">Explore Mode</button>
          <button class="subtab ${diagramMode === "challenge" ? "active" : ""}" data-dmode="challenge">Label Challenge</button>
        </div>
      </div>

      <div class="diagram-layout">
        <div class="diagram-stage">
          <h3 style="margin:0 0 4px">${diag.title}</h3>
          <p class="muted" style="margin:0 0 12px; font-size:0.88rem">${diag.subtitle}</p>
          ${buildDiagramSvg(activeDiagramKey)}
        </div>

        <aside class="diagram-sidebar">
          ${diagramMode === "explore" ? `
            <span class="pill pill-accent">${activeSpot.badge}</span>
            <h3 style="margin:0">${activeSpot.label}</h3>
            <p style="margin:0; font-size:0.95rem">${activeSpot.info}</p>
            <div style="border-top:1px solid var(--border); padding-top:12px">
              <div style="font-size:0.8rem; font-weight:700; color:var(--muted); margin-bottom:8px">ALL NODES IN THIS CYCLE:</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px">
                ${diag.hotspots.map((h, i) => `
                  <button class="btn btn-sm ${h.id === activeHotspotId ? "btn-primary" : "btn-secondary"}" data-pick-node="${h.id}">
                    ${i + 1}. ${h.label}
                  </button>
                `).join("")}
              </div>
            </div>
          ` : `
            <span class="pill pill-blue">Label Challenge (${challengeSolved.size}/${diag.hotspots.length})</span>
            <p style="margin:0; font-size:0.88rem" class="muted">
              1) Pick a label below, then 2) click its numbered pin on the diagram!
            </p>
            <div class="challenge-bank">
              ${diag.hotspots.map(h => `
                <button class="challenge-chip ${challengeSolved.has(h.id) ? "done" : ""} ${challengeTargetLabelId === h.id ? "selected" : ""}"
                  data-clabel="${h.id}" ${challengeSolved.has(h.id) ? "disabled" : ""}>
                  ${h.label}
                </button>
              `).join("")}
            </div>
            <div id="challengeFeedback"></div>
            <button class="btn btn-sm btn-ghost" id="btnResetDiagChallenge">Restart Challenge</button>
          `}
        </aside>
      </div>
    `;

    root.querySelectorAll("[data-dkey]").forEach(b => b.addEventListener("click", () => {
      activeDiagramKey = b.dataset.dkey;
      activeHotspotId = null;
      challengeSolved.clear();
      challengeTargetLabelId = null;
      renderDiagramStudio(root);
    }));

    root.querySelectorAll("[data-dmode]").forEach(b => b.addEventListener("click", () => {
      diagramMode = b.dataset.dmode;
      challengeSolved.clear();
      challengeTargetLabelId = null;
      renderDiagramStudio(root);
    }));

    root.querySelectorAll("[data-pick-node]").forEach(b => b.addEventListener("click", () => {
      activeHotspotId = b.dataset.pickNode;
      renderDiagramStudio(root);
    }));

    root.querySelectorAll("[data-clabel]").forEach(b => b.addEventListener("click", () => {
      challengeTargetLabelId = b.dataset.clabel;
      renderDiagramStudio(root);
    }));

    root.querySelectorAll(".hotspot-node").forEach(node => node.addEventListener("click", () => {
      const hid = node.dataset.hid;
      if (diagramMode === "explore") {
        activeHotspotId = hid;
        renderDiagramStudio(root);
      } else {
        if (!challengeTargetLabelId) {
          document.getElementById("challengeFeedback").innerHTML = `<div class="feedback-box bad">Select a label from the list first!</div>`;
          return;
        }
        if (hid === challengeTargetLabelId) {
          challengeSolved.add(hid);
          challengeTargetLabelId = null;
          if (challengeSolved.size === diag.hotspots.length && !state.solvedDiagrams.includes(activeDiagramKey)) {
            state.solvedDiagrams.push(activeDiagramKey);
            saveState();
          }
          renderDiagramStudio(root);
        } else {
          document.getElementById("challengeFeedback").innerHTML = `<div class="feedback-box bad">Not quite — check where that process happens in the cycle and try again!</div>`;
        }
      }
    }));

    const resetBtn = document.getElementById("btnResetDiagChallenge");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      challengeSolved.clear();
      challengeTargetLabelId = null;
      renderDiagramStudio(root);
    });
  }

  // ---------- FLOW SEQUENCER ----------
  let flowOrders = {};
  function initFlowOrder(chain) {
    if (!flowOrders[chain.id]) {
      const arr = chain.steps.map((text, idx) => ({ text, idx }));
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      flowOrders[chain.id] = { items: arr, checked: false };
    }
    return flowOrders[chain.id];
  }

  function renderFlowSequencer(root) {
    root.innerHTML = `<div class="seq-grid">` + DATA.flowChains.map(chain => {
      const st = initFlowOrder(chain);
      const allRight = st.checked && st.items.every((it, pos) => it.idx === pos);
      return `
        <div class="seq-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px">
            <h3 style="margin:0">${chain.title}</h3>
            ${state.solvedFlows.includes(chain.id) ? `<span class="pill pill-accent">Mastered ✓</span>` : ""}
          </div>
          <p class="muted" style="margin:4px 0 10px; font-size:0.86rem">Use ↑ / ↓ arrows to put the "Easy Flow to Memorize" steps in the exact cycle order.</p>
          <div class="seq-slots">
            ${st.items.map((it, pos) => {
              const cls = st.checked ? (it.idx === pos ? "ok" : "bad") : "";
              return `
                <div class="seq-step ${cls}">
                  <span><strong>${pos + 1}.</strong> ${it.text}</span>
                  <div class="seq-controls">
                    <button class="btn btn-sm btn-secondary" data-move="${chain.id}|${pos}|-1" ${pos === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-sm btn-secondary" data-move="${chain.id}|${pos}|1" ${pos === st.items.length - 1 ? "disabled" : ""}>↓</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap">
            <button class="btn btn-sm btn-primary" data-check-flow="${chain.id}">Check Order</button>
            <button class="btn btn-sm btn-ghost" data-shuffle-flow="${chain.id}">Reshuffle</button>
            ${st.checked ? `<span style="font-weight:700; color:${allRight ? "var(--ok)" : "var(--bad)"}">${allRight ? "Perfect sequence!" : "Highlighted steps are out of order."}</span>` : ""}
          </div>
        </div>
      `;
    }).join("") + `</div>`;

    root.querySelectorAll("[data-move]").forEach(b => b.addEventListener("click", () => {
      const [id, posStr, dirStr] = b.dataset.move.split("|");
      const pos = Number(posStr), dir = Number(dirStr);
      const items = flowOrders[id].items;
      [items[pos], items[pos + dir]] = [items[pos + dir], items[pos]];
      flowOrders[id].checked = false;
      renderFlowSequencer(root);
    }));

    root.querySelectorAll("[data-check-flow]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.checkFlow;
      const st = flowOrders[id];
      st.checked = true;
      if (st.items.every((it, pos) => it.idx === pos) && !state.solvedFlows.includes(id)) {
        state.solvedFlows.push(id);
        saveState();
      }
      renderFlowSequencer(root);
    }));

    root.querySelectorAll("[data-shuffle-flow]").forEach(b => b.addEventListener("click", () => {
      delete flowOrders[b.dataset.shuffleFlow];
      renderFlowSequencer(root);
    }));
  }

  // ---------- FORMULA MATCHER ----------
  let matchState = { selectedFormula: null, matched: new Set(), shuffledMeanings: null, wrongFormula: null };
  function renderFormulaMatcher(root) {
    if (!matchState.shuffledMeanings) {
      matchState.shuffledMeanings = [...DATA.formulaMatches].sort(() => Math.random() - 0.5);
    }

    root.innerHTML = `
      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px">
          <div>
            <h3 style="margin:0">Chemical Formulas &amp; Equations Match (${matchState.matched.size}/${DATA.formulaMatches.length})</h3>
            <p class="muted" style="margin:4px 0 0; font-size:0.88rem">Click a formula on the left, then click its matching biological role on the right.</p>
          </div>
          <button class="btn btn-sm btn-ghost" id="btnResetMatch">Reset Match</button>
        </div>

        <div class="match-grid">
          <div class="match-col">
            ${DATA.formulaMatches.map(m => `
              <button class="match-item ${matchState.matched.has(m.formula) ? "matched" : ""} ${matchState.selectedFormula === m.formula ? "selected" : ""} ${matchState.wrongFormula === m.formula ? "wrong" : ""}"
                data-mf="${m.formula}" ${matchState.matched.has(m.formula) ? "disabled" : ""}>
                <code>${m.formula}</code>
              </button>
            `).join("")}
          </div>
          <div class="match-col">
            ${matchState.shuffledMeanings.map(m => `
              <button class="match-item ${matchState.matched.has(m.formula) ? "matched" : ""}"
                data-mm="${m.formula}" ${matchState.matched.has(m.formula) ? "disabled" : ""}>
                ${m.meaning}
              </button>
            `).join("")}
          </div>
        </div>

        <div style="margin-top:22px; padding-top:16px; border-top:1px solid var(--border)">
          <h4 style="margin:0 0 8px">Must-Memorize Equations (Slide 10 &amp; Pg. 44 H.W. Q2)</h4>
          <p style="margin:4px 0"><strong>Photosynthesis:</strong> <code>6CO₂ + 6H₂O —(light energy)→ C₆H₁₂O₆ + 6O₂</code></p>
          <p style="margin:4px 0"><strong>Cellular Respiration:</strong> <code>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (ATP)</code></p>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-mf]").forEach(b => b.addEventListener("click", () => {
      matchState.selectedFormula = b.dataset.mf;
      matchState.wrongFormula = null;
      renderFormulaMatcher(root);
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
      renderFormulaMatcher(root);
    }));

    document.getElementById("btnResetMatch").addEventListener("click", () => {
      matchState = { selectedFormula: null, matched: new Set(), shuffledMeanings: null, wrongFormula: null };
      renderFormulaMatcher(root);
    });
  }

  // ---------- FLASHCARDS, HOMEWORK & SORTER ----------
  let practiceMode = "flashcards";
  let fcIndex = 0;
  let fcFlipped = false;
  let sorterDecisions = {};

  document.querySelectorAll("#practiceModeTabs .subtab").forEach(btn => {
    btn.addEventListener("click", () => {
      practiceMode = btn.dataset.pmode;
      document.querySelectorAll("#practiceModeTabs .subtab").forEach(b => b.classList.toggle("active", b === btn));
      renderPractice();
    });
  });

  function renderPractice() {
    const root = document.getElementById("practiceContainer");
    if (practiceMode === "flashcards") renderFlashcards(root);
    else if (practiceMode === "homework") renderHomework(root);
    else renderSorter(root);
  }

  function renderFlashcards(root) {
    const card = DATA.flashcards[fcIndex];
    const isMastered = state.masteredCards.includes(card.id);
    root.innerHTML = `
      <div class="flashcard-wrap">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.88rem" class="muted">
          <span>Card ${fcIndex + 1} of ${DATA.flashcards.length} • ${card.topic.toUpperCase()}</span>
          <span>Mastered: ${state.masteredCards.length}/${DATA.flashcards.length}</span>
        </div>

        <div class="flashcard" id="flashcardBox">
          <span class="pill ${isMastered ? "pill-accent" : "pill-blue"}" style="margin-bottom:14px">
            ${fcFlipped ? "Definition / Answer" : (isMastered ? "Term (Mastered ✓)" : "Term — Click to Flip")}
          </span>
          ${fcFlipped
            ? `<div class="flashcard-def">${card.def}</div>`
            : `<div class="flashcard-term">${card.term}</div>`
          }
        </div>

        <div class="flashcard-actions">
          <div style="display:flex; gap:8px">
            <button class="btn btn-secondary" id="fcPrev">← Prev</button>
            <button class="btn btn-secondary" id="fcNext">Next →</button>
          </div>
          <div style="display:flex; gap:8px">
            <button class="btn btn-ghost" id="fcReview">Need Review</button>
            <button class="btn btn-primary" id="fcGotIt">Got It ✓</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("flashcardBox").addEventListener("click", () => {
      fcFlipped = !fcFlipped;
      renderFlashcards(root);
    });
    document.getElementById("fcPrev").addEventListener("click", () => {
      fcIndex = (fcIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
      fcFlipped = false;
      renderFlashcards(root);
    });
    document.getElementById("fcNext").addEventListener("click", () => {
      fcIndex = (fcIndex + 1) % DATA.flashcards.length;
      fcFlipped = false;
      renderFlashcards(root);
    });
    document.getElementById("fcGotIt").addEventListener("click", () => {
      if (!state.masteredCards.includes(card.id)) state.masteredCards.push(card.id);
      saveState();
      fcIndex = (fcIndex + 1) % DATA.flashcards.length;
      fcFlipped = false;
      renderFlashcards(root);
    });
    document.getElementById("fcReview").addEventListener("click", () => {
      state.masteredCards = state.masteredCards.filter(id => id !== card.id);
      saveState();
      fcIndex = (fcIndex + 1) % DATA.flashcards.length;
      fcFlipped = false;
      renderFlashcards(root);
    });
  }

  let hwInputs = {};
  let hwRevealed = {};
  function renderHomework(root) {
    root.innerHTML = `<div class="hw-list">` + DATA.homeworkPg44.map(hw => {
      const val = hwInputs[hw.id] || "";
      const lower = val.toLowerCase();
      const hits = hw.keywords.filter(k => lower.includes(k));
      const revealed = !!hwRevealed[hw.id];
      return `
        <div class="hw-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap">
            <span class="pill pill-accent">Pg. 44 H.W. • ${hw.num}</span>
            <span class="muted" style="font-size:0.82rem">Key concepts matched: ${hits.length}/${hw.keywords.length}</span>
          </div>
          <h3 style="margin:10px 0 4px">${hw.prompt}</h3>
          <textarea class="hw-textarea" data-hw-input="${hw.id}" placeholder="Type your own explanation to check key biology terms...">${val}</textarea>
          <div class="kw-chips">
            ${hw.keywords.map(k => `<span class="kw-chip ${lower.includes(k) ? "hit" : ""}">${k}</span>`).join("")}
          </div>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap">
            <button class="btn btn-sm btn-primary" data-hw-toggle="${hw.id}">${revealed ? "Hide Model Answer" : "Reveal Model Answer"}</button>
            <button class="btn btn-sm btn-secondary" data-hw-done="${hw.id}">
              ${state.hwDone.includes(hw.id) ? "Completed ✓" : "Mark Completed"}
            </button>
          </div>
          ${revealed ? `<div class="hw-model"><strong>Model Answer (Packet p. 18):</strong><br>${hw.modelAnswer}</div>` : ""}
        </div>
      `;
    }).join("") + `</div>`;

    root.querySelectorAll("[data-hw-input]").forEach(ta => ta.addEventListener("input", () => {
      const id = ta.dataset.hwInput;
      hwInputs[id] = ta.value;
      const hw = DATA.homeworkPg44.find(x => x.id === id);
      const lower = ta.value.toLowerCase();
      const card = ta.closest(".hw-card");
      card.querySelectorAll(".kw-chip").forEach((chip, i) => {
        chip.classList.toggle("hit", lower.includes(hw.keywords[i]));
      });
    }));

    root.querySelectorAll("[data-hw-toggle]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.hwToggle;
      hwRevealed[id] = !hwRevealed[id];
      renderHomework(root);
    }));

    root.querySelectorAll("[data-hw-done]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.hwDone;
      if (!state.hwDone.includes(id)) state.hwDone.push(id);
      else state.hwDone = state.hwDone.filter(x => x !== id);
      saveState();
      renderHomework(root);
    }));
  }

  function renderSorter(root) {
    const score = DATA.sorterItems.filter(s => sorterDecisions[s.id] === s.category).length;
    root.innerHTML = `
      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px">
          <div>
            <h3 style="margin:0">Short-Term vs. Long-Term Cycle Sorter (${score}/${DATA.sorterItems.length})</h3>
            <p class="muted" style="margin:4px 0 0; font-size:0.88rem">Classify each process as Short-Term (fast/biotic) or Long-Term (geological/rock/fossil fuel).</p>
          </div>
          <button class="btn btn-sm btn-ghost" id="btnResetSorter">Reset</button>
        </div>
        <div class="seq-slots">
          ${DATA.sorterItems.map(item => {
            const pick = sorterDecisions[item.id];
            const isRight = pick && pick === item.category;
            const isWrong = pick && pick !== item.category;
            return `
              <div class="seq-step ${isRight ? "ok" : ""} ${isWrong ? "bad" : ""}">
                <div>
                  <div style="font-weight:600">${item.text}</div>
                  ${pick ? `<div style="font-size:0.82rem; margin-top:4px">${item.explain}</div>` : ""}
                </div>
                <div style="display:flex; gap:6px; flex-shrink:0">
                  <button class="btn btn-sm ${pick === "short" ? "btn-primary" : "btn-secondary"}" data-sort="${item.id}|short">Short-Term</button>
                  <button class="btn btn-sm ${pick === "long" ? "btn-primary" : "btn-secondary"}" data-sort="${item.id}|long">Long-Term</button>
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
      renderSorter(root);
    }));
    document.getElementById("btnResetSorter").addEventListener("click", () => {
      sorterDecisions = {};
      renderSorter(root);
    });
  }

  // ---------- QUIZ SIMULATOR ----------
  let activeQuiz = null;

  function renderQuizHome() {
    if (activeQuiz) {
      renderActiveQuiz();
      return;
    }
    const root = document.getElementById("quizContainer");
    const slideCount = DATA.quizQuestions.filter(q => q.slideExact).length;
    root.innerHTML = `
      <div class="quiz-shell">
        <div class="view-header">
          <div>
            <h1>Quiz &amp; Exam Simulator</h1>
            <p class="muted">Test yourself with the exact teacher slide quiz, full 32-question exam, topic drills, or missed items.</p>
          </div>
        </div>

        <div class="quiz-setup-grid">
          <div class="quiz-mode-card">
            <div>
              <span class="pill pill-accent">All 23 Pages</span>
              <h3 style="margin:8px 0 4px">Full Mastery Exam (32 Qs)</h3>
              <p class="muted" style="font-size:0.86rem; margin:0">Covers every cycle, equation, percentage, human impact, and Pg. 44 concept.</p>
            </div>
            <button class="btn btn-primary" onclick="startQuiz('all')">Start Full Exam</button>
          </div>

          <div class="quiz-mode-card">
            <div>
              <span class="pill pill-blue">Pages 19–23 Exact</span>
              <h3 style="margin:8px 0 4px">Slide Quiz Exact (${slideCount} Qs)</h3>
              <p class="muted" style="font-size:0.86rem; margin:0">All 5 multiple-choice quiz questions straight from the end of your slide deck.</p>
            </div>
            <button class="btn btn-secondary" onclick="startQuiz('slide')">Start Slide Quiz</button>
          </div>

          <div class="quiz-mode-card">
            <div>
              <span class="pill pill-warn">Adaptive Review</span>
              <h3 style="margin:8px 0 4px">Drill Missed (${state.missedIds.length})</h3>
              <p class="muted" style="font-size:0.86rem; margin:0">Focus exclusively on questions you missed previously until the queue is 0.</p>
            </div>
            <button class="btn btn-secondary" onclick="startMissedDrill()" ${state.missedIds.length === 0 ? "disabled" : ""}>Drill Missed</button>
          </div>
        </div>

        <h3 style="margin:22px 0 10px">Or Pick a Specific Topic Quiz</h3>
        <div style="display:flex; gap:10px; flex-wrap:wrap">
          ${DATA.topics.map(t => `
            <button class="btn btn-secondary" onclick="startQuiz('${t.id}')">${t.title}</button>
          `).join("")}
        </div>
      </div>
    `;
  }

  window.startQuiz = function (mode) {
    let pool = [];
    let label = "";
    if (mode === "all") {
      pool = [...DATA.quizQuestions];
      label = "Full Mastery Exam";
    } else if (mode === "slide") {
      pool = DATA.quizQuestions.filter(q => q.slideExact);
      label = "Teacher Slide Quiz (Pages 19–23)";
    } else if (mode === "missed") {
      pool = DATA.quizQuestions.filter(q => state.missedIds.includes(q.id));
      label = "Missed Questions Drill";
    } else {
      pool = DATA.quizQuestions.filter(q => q.topic === mode);
      const t = DATA.topics.find(x => x.id === mode);
      label = t ? t.title : mode;
    }

    if (mode !== "slide") {
      pool = pool.sort(() => Math.random() - 0.5);
    }

    activeQuiz = {
      label,
      mode,
      questions: pool,
      index: 0,
      answers: {},
      checked: {},
      finished: false
    };
    switchView("quiz");
  };

  window.startMissedDrill = function () {
    if (state.missedIds.length === 0) return;
    startQuiz("missed");
  };

  function renderActiveQuiz() {
    const root = document.getElementById("quizContainer");
    const qz = activeQuiz;

    if (qz.finished) {
      const total = qz.questions.length;
      const right = qz.questions.filter(q => qz.answers[q.id] === q.answer).length;
      const pct = Math.round((right / total) * 100);

      root.innerHTML = `
        <div class="quiz-shell">
          <div class="quiz-q-card" style="text-align:center">
            <span class="pill pill-accent">${qz.label} Complete</span>
            <h1 style="font-size:2.6rem; margin:12px 0 4px; color:var(--accent)">${pct}%</h1>
            <p class="muted" style="margin:0 0 18px">You scored <strong>${right} out of ${total}</strong> correct.</p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap">
              <button class="btn btn-primary" id="btnFinishRetry">Retake This Quiz</button>
              <button class="btn btn-secondary" id="btnFinishBack">All Quiz Modes</button>
              ${state.missedIds.length > 0 ? `<button class="btn btn-ghost" onclick="startMissedDrill()">Drill Missed (${state.missedIds.length})</button>` : ""}
            </div>
          </div>
          <div class="hw-list" style="margin-top:20px">
            ${qz.questions.map((q, i) => {
              const ok = qz.answers[q.id] === q.answer;
              return `
                <div class="quiz-q-card">
                  <div style="font-weight:700; color:${ok ? "var(--ok)" : "var(--bad)"}; margin-bottom:6px">
                    Q${i + 1}: ${ok ? "Correct ✓" : "Missed ✗"}
                  </div>
                  <div style="font-weight:600; margin-bottom:6px">${q.q}</div>
                  <div style="font-size:0.88rem"><strong>Correct Answer:</strong> ${q.options[q.answer]}</div>
                  <div class="muted" style="font-size:0.86rem; margin-top:4px">${q.explain}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;

      document.getElementById("btnFinishRetry").addEventListener("click", () => {
        const m = qz.mode;
        activeQuiz = null;
        startQuiz(m);
      });
      document.getElementById("btnFinishBack").addEventListener("click", () => {
        activeQuiz = null;
        renderQuizHome();
      });
      return;
    }

    const q = qz.questions[qz.index];
    const picked = qz.answers[q.id];
    const isChecked = !!qz.checked[q.id];
    const letters = ["A", "B", "C", "D"];

    root.innerHTML = `
      <div class="quiz-shell">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px">
          <div>
            <strong>${qz.label}</strong>
            <span class="muted"> • Question ${qz.index + 1} of ${qz.questions.length}</span>
          </div>
          <button class="btn btn-sm btn-ghost" id="btnExitQuiz">Exit Quiz</button>
        </div>

        <div class="progress-bar" style="margin-bottom:16px">
          <div class="progress-fill" style="width:${((qz.index + 1) / qz.questions.length) * 100}%; background:var(--accent)"></div>
        </div>

        <div class="quiz-q-card">
          <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap">
            <span class="pill pill-blue">${q.topic.toUpperCase()}</span>
            ${q.slideExact ? `<span class="pill pill-accent">Exact Teacher Slide Q#${q.slideNum}</span>` : ""}
          </div>
          <h2 style="margin:0 0 10px; font-size:1.22rem">${q.q}</h2>

          <div class="quiz-options">
            ${q.options.map((opt, idx) => {
              let cls = "";
              if (isChecked) {
                if (idx === q.answer) cls = "correct";
                else if (idx === picked) cls = "incorrect";
              } else if (idx === picked) {
                cls = "selected";
              }
              return `
                <button class="quiz-opt ${cls}" data-opt="${idx}" ${isChecked ? "disabled" : ""}>
                  <span class="opt-letter">${letters[idx]}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${isChecked ? `
            <div class="feedback-box ${picked === q.answer ? "ok" : "bad"}">
              <strong>${picked === q.answer ? "Correct!" : "Incorrect."}</strong> ${q.explain}
            </div>
          ` : ""}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px; gap:10px">
            <button class="btn btn-secondary" id="btnPrevQ" ${qz.index === 0 ? "disabled" : ""}>← Previous</button>
            ${isChecked ? `
              <button class="btn btn-primary" id="btnNextQ">
                ${qz.index === qz.questions.length - 1 ? "Finish & View Results" : "Next Question →"}
              </button>
            ` : `<span class="muted" style="font-size:0.86rem">Select an answer to check immediately</span>`}
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnExitQuiz").addEventListener("click", () => {
      activeQuiz = null;
      renderQuizHome();
    });

    root.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => {
      const idx = Number(b.dataset.opt);
      qz.answers[q.id] = idx;
      qz.checked[q.id] = true;

      const ts = state.topicScores[q.topic];
      if (ts) {
        ts.total += 1;
        if (idx === q.answer) ts.right += 1;
      }

      if (idx === q.answer) {
        state.streak += 1;
        state.missedIds = state.missedIds.filter(id => id !== q.id);
      } else {
        state.streak = 0;
        if (!state.missedIds.includes(q.id)) state.missedIds.push(q.id);
      }
      saveState();
      renderActiveQuiz();
    }));

    document.getElementById("btnPrevQ").addEventListener("click", () => {
      if (qz.index > 0) {
        qz.index -= 1;
        renderActiveQuiz();
      }
    });

    const nextBtn = document.getElementById("btnNextQ");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (qz.index < qz.questions.length - 1) {
          qz.index += 1;
          renderActiveQuiz();
        } else {
          qz.finished = true;
          const right = qz.questions.filter(item => qz.answers[item.id] === item.answer).length;
          const pct = Math.round((right / qz.questions.length) * 100);
          state.quizzesCompleted += 1;
          if (state.bestScore === null || pct > state.bestScore) state.bestScore = pct;
          saveState();
          renderActiveQuiz();
        }
      });
    }
  }

  // Initial render
  renderDashboard();
})();
