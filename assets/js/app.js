/* ============================================================
   DO FROGS DRINK HOT CHOCOLATE? — app logic
   ============================================================ */

(function () {
  "use strict";

  const main = document.getElementById("main");
  const starMeter = document.getElementById("starMeter");
  const brandMark = document.getElementById("brandMark");
  const toastEl = document.getElementById("toast");
  const backdrop = document.getElementById("modalBackdrop");
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const STORAGE_KEY = "frogs-hot-chocolate-v1";
  const MAX_QUIZ = QUIZ_IDS.length;

  const STAGE_COLORS = {
    frog: "#EE6A2A",
    penguin: "#A6B7A0",
    butterfly: "#F6E1A4",
    fox: "#C9D6C1",
    turtle: "#F3DFA3",
    polarBear: "#B9C9A8",
    whale: "#4A5654",
    squirrel: "#C95B2A",
    macaque: "#EE6A2A",
    tuatara: "#5E5038",
    bee: "#AFC48F",
    bird: "#C6D6C4",
    guanaco: "#F0D58B"
  };
  const DARK_STAGES = new Set(["whale", "tuatara"]);

  const PAGE_TINTS = {
    frog: "#F0D170",
    penguin: "#B8C9A5",
    butterfly: "#F3C77C",
    fox: "#DCE3D6",
    turtle: "#D9D38A",
    polarBear: "#DCE6D5",
    whale: "#A8C0B8",
    squirrel: "#D8B98E",
    macaque: "#F0B27A",
    tuatara: "#C7D3A6",
    bee: "#F3D06C",
    bird: "#F2C58A",
    guanaco: "#E8C58A"
  };

  const STATIONS = [
    {
      id: "quiz",
      num: 1,
      title: "YES or NO?",
      skill: "Reading · Facts",
      desc: "13 silly questions from the book. Guess first, then check the science.",
      color: "yellow",
      art: "frog"
    },
    {
      id: "words",
      num: 2,
      title: "Word Lab",
      skill: "Vocabulary",
      desc: "Match animals to clues, fill the gaps and sort winter words.",
      color: "sage",
      art: "butterfly"
    },
    {
      id: "grammar",
      num: 3,
      title: "Grammar Camp",
      skill: "Grammar",
      desc: "Do or does? Link ideas with because, so and when. Compare like a scientist.",
      color: "orange",
      art: "bird"
    },
    {
      id: "logic",
      num: 4,
      title: "Logic Lodge",
      skill: "Thinking",
      desc: "Solve animal riddles, build cause-and-effect chains and spot the odd one out.",
      color: "teal",
      art: "fox"
    },
    {
      id: "create",
      num: 5,
      title: "Make a Page",
      skill: "Writing",
      desc: "Invent your own silly question page — and print it like a real book page.",
      color: "cream",
      art: "polarBear"
    }
  ];

  const STATION_TITLES = {
    quiz: "YES or NO?",
    words: "Word Lab",
    grammar: "Grammar Camp",
    logic: "Logic Lodge",
    create: "Make a Page"
  };

  function freshState() {
    return {
      view: "home",
      stars: { quiz: false, words: false, grammar: false, logic: false, create: false },
      name: "",
      quiz: { index: 0, selected: null, revealed: false, answers: [] },
      words: {
        tab: "match",
        animalOrder: null,
        clueOrder: null,
        matched: [],
        selectedAnimal: null,
        gapSelected: null,
        gapSolved: [],
        sortSelected: null,
        sortSolved: []
      },
      grammar: {
        tab: "do",
        solved: { do: [], link: [], compare: [] }
      },
      logic: {
        tab: "riddle",
        riddleIndex: 0,
        riddleSolved: [],
        riddleChosen: null,
        riddleCorrect: false,
        chainTab: 0,
        chainOrders: null,
        chainProgress: null,
        chainDone: [],
        oddSolved: []
      },
      create: {
        animal: "penguin",
        action: "huddle",
        pageMade: false
      }
    };
  }

  let state = freshState();

  /* ---------------- storage ---------------- */

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        if (saved.stars) {
          Object.keys(state.stars).forEach((k) => {
            if (saved.stars[k]) state.stars[k] = true;
          });
        }
        if (typeof saved.name === "string") state.name = saved.name;
        if (saved.create) {
          if (CREATE_ANIMALS.includes(saved.create.animal)) state.create.animal = saved.create.animal;
          if (CREATE_OPTIONS[state.create.animal].includes(saved.create.action)) state.create.action = saved.create.action;
        }
      }
    } catch (e) {
      /* localStorage can be unavailable on file:// in some browsers */
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        stars: state.stars,
        name: state.name,
        create: state.create
      }));
    } catch (e) { /* ignore */ }
  }

  /* ---------------- helpers ---------------- */

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  function starIcon(on) {
    return `<span class="star-slot${on ? " on" : ""}">${ICONS.star}</span>`;
  }

  function renderStars(popNew) {
    const total = Object.values(state.stars).filter(Boolean).length;
    starMeter.innerHTML = Object.keys(state.stars).map((k) => starIcon(state.stars[k])).join("");
    starMeter.setAttribute("aria-label", `${total} of 5 stars earned`);
  }

  function syncBrand() {
    brandMark.innerHTML = portraitSVG("frog", "", "face");
  }

  function ensureWordOrders() {
    if (!state.words.animalOrder) {
      state.words.animalOrder = shuffle(MATCH_PAIRS.map((p) => p.animal));
      state.words.clueOrder = shuffle(MATCH_PAIRS.map((p) => p.clue));
    }
  }

  function ensureChainOrders() {
    if (!state.logic.chainOrders) {
      state.logic.chainOrders = {};
      state.logic.chainProgress = {};
      CHAINS.forEach((c) => {
        state.logic.chainOrders[c.id] = shuffle(c.steps.map((_, i) => i));
        state.logic.chainProgress[c.id] = 0;
      });
    }
  }

  function stationProgress(id) {
    if (id === "quiz") {
      return { count: state.quiz.answers.length, total: MAX_QUIZ, done: state.quiz.answers.length >= MAX_QUIZ };
    }
    if (id === "words") {
      const matchDone = state.words.matched.length === MATCH_PAIRS.length;
      const gapDone = state.words.gapSolved.length === GAP_FILL.length;
      const sortDone = state.words.sortSolved.length === SORT_WORDS.length;
      const count = [matchDone, gapDone, sortDone].filter(Boolean).length;
      return { count, total: 3, done: count === 3 };
    }
    if (id === "grammar") {
      const doDone = state.grammar.solved.do.length === DO_DOES.length;
      const linkDone = state.grammar.solved.link.length === LINK_IT.length;
      const compareDone = state.grammar.solved.compare.length === COMPARE_IT.length;
      const count = [doDone, linkDone, compareDone].filter(Boolean).length;
      return { count, total: 3, done: count === 3 };
    }
    if (id === "logic") {
      const riddleDone = state.logic.riddleSolved.length === RIDDLES.length;
      const chainDone = state.logic.chainDone.length === CHAINS.length;
      const oddDone = state.logic.oddSolved.length === ODD_ONE.length;
      const count = [riddleDone, chainDone, oddDone].filter(Boolean).length;
      return { count, total: 3, done: count === 3 };
    }
    const made = state.create.pageMade || state.stars.create;
    return { count: made ? 1 : 0, total: 1, done: made };
  }

  function awardStars() {
    const earned = [];
    Object.keys(state.stars).forEach((id) => {
      if (!state.stars[id] && stationProgress(id).done) {
        state.stars[id] = true;
        earned.push(id);
      }
    });
    if (earned.length) {
      save();
      renderStars();
      toast(earned.length === 1 ? `★ Star earned: ${STATION_TITLES[earned[0]]}` : `★ ${earned.length} stars earned!`);
    }
  }

  function go(view) {
    state.view = view;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function viewHead(kicker, title, intro, extra = "", mascot = "") {
    return `
      <div class="activity-top">
        <div class="activity-title">
          <span class="kicker">${kicker}</span>
          <h2>${title}</h2>
          <p>${intro}</p>
        </div>
        <div class="activity-side">
          ${mascot ? `<span class="activity-mascot">${portraitSVG(mascot, "", "face")}</span>` : ""}
          ${extra}
        </div>
      </div>`;
  }

  function backButton(label = "Trail") {
    return `<button class="back-btn" data-act="nav" data-view="trail">← ${label}</button>`;
  }

  /* ---------------- home ---------------- */

  function snowfall() {
    const flakes = [];
    for (let i = 0; i < 16; i++) {
      flakes.push(`<span style="--x:${Math.floor(Math.random() * 100)}%;--s:${4 + Math.floor(Math.random() * 7)}px;--d:${8 + Math.random() * 10}s;--delay:-${Math.random() * 12}s"></span>`);
    }
    return `<div class="snowfall" aria-hidden="true">${flakes.join("")}</div>`;
  }

  function homeView() {
    return `
      <section class="view home-view">
        <div class="hero-panel">
          ${snowfall()}
          <div class="hero-copy">
            <span class="kicker">A winter survival lab · 10–11</span>
            <h1 class="hero-title">
              <span class="line">Do Frogs</span>
              <span class="line">Drink Hot</span>
              <span class="line accent">Chocolate?</span>
            </h1>
            <p class="hero-sub">How animals keep warm — and how <em>you</em> can find out.</p>
            <p class="hero-ru">Интерактивная тетрадь по книге Этты Канер и Джона Мартца. Читай, угадывай, проверяй — и сделай свою страницу.</p>
            <div class="hero-actions">
              <button class="btn btn-accent" data-act="nav" data-view="trail">Let's find out... ${ICONS.arrow}</button>
              <button class="btn btn-ghost" data-act="help">How to play</button>
            </div>
            <ul class="hero-chips">
              <li><b>13</b> silly questions</li>
              <li><b>25</b> word tasks</li>
              <li><b>3</b> logic trails</li>
              <li><b>1</b> page to make</li>
            </ul>
            <div class="cast-strip">
              <span class="cast-snow">${ICONS.snow}</span>
              <span>Featuring 13 cold-weather experts — from frozen frogs to hot-spring monkeys</span>
            </div>
          </div>
          <div class="hero-art">
            <div class="hero-frame">
              <div class="hero-sticker">NO!</div>
              <div class="hero-stamp">for<br>curious<br>kids</div>
              <div class="frame-art">${sceneSVG("frog")}</div>
              <div class="frame-caption">“Some frogs turn into frogsicles!”</div>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- trail ---------------- */

  function trailView() {
    const totalStars = Object.values(state.stars).filter(Boolean).length;
    const allDone = totalStars === 5;
    const cards = STATIONS.map((s) => {
      const p = stationProgress(s.id);
      const complete = state.stars[s.id];
      const pct = complete ? 100 : Math.round((p.count / p.total) * 100);
      const progressText = complete ? "complete" : `${p.count} / ${p.total}`;
      const star = complete ? `<span class="station-star">${ICONS.star}</span>` : "";
      return `
        <article class="station-card c-${s.color}" style="--tilt:${s.num % 2 ? "-0.7deg" : "0.8deg"}" role="button" tabindex="0" data-act="nav" data-view="${s.id}" aria-label="Open ${s.title}">
          ${star}
          <div class="station-top">
            <span class="station-num">${s.num}</span>
            <span class="station-skill">${s.skill}</span>
          </div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <div class="card-art">${portraitSVG(s.art, "", "face")}</div>
          <div class="station-bottom">
            <span class="station-progress${complete ? " is-done" : ""}">
              <span class="progress-track"><span class="progress-fill" style="width:${pct}%"></span></span>
              ${progressText}
            </span>
            <span class="station-arrow">→</span>
          </div>
        </article>`;
    }).join("");

    return `
      <section class="view trail-view">
        <div class="trail-head">
          <div>
            <span class="kicker">Your route</span>
            <h2>The Winter Survival Trail</h2>
            <p class="trail-intro">Five stops. One Winter Explorer badge. Choose any stop — or follow the numbers from 1 to 5.</p>
          </div>
          <div class="trail-score">
            <b>${totalStars} / 5</b>
            <span>stars collected</span>
          </div>
        </div>
        <div class="station-grid">${cards}</div>
        <div class="trail-foot">
          <span>${allDone ? "You did it! Your Winter Explorer certificate is ready." : "Tip: start with YES or NO. It gives you the facts for everything else."}</span>
          <span>
            ${allDone ? `<button class="btn btn-accent btn-small" data-act="open-cert">Get my certificate ${ICONS.arrow}</button>` : ""}
            <button class="tiny-link" data-act="help" data-tab="grownups">For grown-ups</button>
          </span>
        </div>
      </section>`;
  }

  /* ---------------- quiz ---------------- */

  function quizView() {
    if (state.quiz.answers.length >= MAX_QUIZ && state.quiz.index >= MAX_QUIZ) {
      return quizSummaryView();
    }
    const i = Math.min(state.quiz.index, MAX_QUIZ - 1);
    const id = QUIZ_IDS[i];
    const animal = ANIMALS[id];
    const stage = STAGE_COLORS[id] || animal.color;
    const dark = DARK_STAGES.has(id);
    const dots = QUIZ_IDS.map((_, n) => {
      if (n < state.quiz.answers.length) return `<i class="done"></i>`;
      if (n === i) return `<i class="now"></i>`;
      return `<i></i>`;
    }).join("");

    if (!state.quiz.revealed) {
      return `
        <section class="view quiz-view">
          <div class="quiz-stage${dark ? " dark-stage" : ""}" style="--stage:${stage}">
            <div class="quiz-top">
              ${backButton("Trail")}
              <div class="quiz-progress">
                <span>Question ${i + 1} / ${MAX_QUIZ}</span>
                <span class="quiz-dots" aria-hidden="true">${dots}</span>
              </div>
            </div>
            <div class="quiz-main">
              <h2 class="quiz-q">${animal.question}</h2>
              <div class="quiz-scene">${sceneSVG(id)}</div>
              <div class="quiz-actions">
                <button class="answer-btn yes" data-act="quiz-answer" data-value="YES">YES!<span class="ru">да</span></button>
                <button class="answer-btn no" data-act="quiz-answer" data-value="NO">NO!<span class="ru">нет</span></button>
              </div>
            </div>
            <p class="quiz-hint">Сначала догадайся — потом проверь себя.</p>
          </div>
        </section>`;
    }

    const selected = state.quiz.selected;
    const correct = quizIsCorrect(animal, selected);
    const label = animal.answer === "YES_SORT"
      ? `YES!<span class="small">(SORT OF)</span>`
      : animal.answer === "BOTH"
        ? `YES<span class="small">AND NO!</span>`
        : ANSWER_LABEL[animal.answer];
    const verdict = correct
      ? (animal.answer === "YES_SORT" ? "You got it — sort of!" : animal.answer === "BOTH" ? "Both answers work!" : "You got it!")
      : "Good try!";
    const verdictRu = correct ? "Точно!" : "Почти! Вот как это работает.";
    const yourChoice = selected === "YES" ? "YES!" : "NO!";

    return `
      <section class="view quiz-view">
        <div class="answer-stage${dark ? " dark-tone" : ""}" style="--stage:${stage}">
          <div class="quiz-top">
            ${backButton("Trail")}
            <div class="quiz-progress">
              <span>Question ${i + 1} / ${MAX_QUIZ}</span>
              <span class="quiz-dots" aria-hidden="true">${dots}</span>
            </div>
          </div>
          <div class="answer-top" style="margin-top:10px">
            <div class="answer-word">${label}</div>
            <div class="answer-verdict">
              <span class="verdict-pill ${correct ? "good" : "ok"}">${verdict}</span>
              <span class="your-choice">You chose ${yourChoice}</span>
              <small>${verdictRu}</small>
            </div>
          </div>
          <div class="answer-grid">
            <div class="answer-art">${answerArt(id)}</div>
            <div class="answer-text">
              <div class="fact-label">The science bit</div>
              <p class="fact">${animal.fact}</p>
              <div class="word-chip"><strong>${animal.word}</strong><span>${animal.wordRu}</span></div>
            </div>
          </div>
          <div class="answer-actions">
            <div class="left"></div>
            <button class="btn btn-primary" data-act="quiz-next">Next question ${ICONS.arrow}</button>
          </div>
        </div>
      </section>`;
  }

  function quizIsCorrect(animal, value) {
    if (animal.answer === "BOTH") return true;
    if (animal.answer === "YES_SORT") return value === "YES";
    return animal.answer === value;
  }

  function quizSummaryView() {
    const correct = state.quiz.answers.filter((a) => a.correct).length;
    let title = "Brave beginner!";
    let text = "Every question teaches you something new. Try again and watch your score grow.";
    if (correct >= 11) {
      title = "Winter fact detective!";
      text = "You know your frogs from your foxes. The animals would be impressed.";
    } else if (correct >= 8) {
      title = "Cold-weather expert!";
      text = "You remembered the big ideas and caught most of the sneaky details.";
    } else if (correct >= 4) {
      title = "Curious explorer!";
      text = "You are getting the hang of it. A second walk through the questions will help.";
    }
    return `
      <section class="view quiz-view">
        <div class="quiz-summary">
          <div class="kicker" style="justify-content:center">Stop 1 complete</div>
          <div class="score-big">${correct}<span style="font-size:.4em;color:var(--ink-soft)"> / ${MAX_QUIZ}</span></div>
          <h2>${title}</h2>
          <p>${text}</p>
          <p class="ru-hand">Звезда за остановку уже в твоей коллекции. Можно пройти ещё раз — вопросы те же, а вот заметить детали со второго раза легче.</p>
          <div class="summary-stars">${ICONS.star}${ICONS.star}${ICONS.star}</div>
          <div class="summary-actions">
            <button class="btn btn-ghost" data-act="nav" data-view="trail">Back to trail</button>
            <button class="btn btn-primary" data-act="quiz-restart">Try again ${ICONS.arrow}</button>
            <button class="btn btn-teal" data-act="nav" data-view="words">Word Lab ${ICONS.arrow}</button>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- word lab ---------------- */

  function wordTabs() {
    const done = {
      match: state.words.matched.length === MATCH_PAIRS.length,
      gap: state.words.gapSolved.length === GAP_FILL.length,
      sort: state.words.sortSolved.length === SORT_WORDS.length
    };
    const tabs = [
      ["match", "Match them"],
      ["gap", "Gap fill"],
      ["sort", "Sort it"]
    ];
    return `<div class="tabs" role="tablist" aria-label="Word Lab tasks">${tabs.map(([id, label]) => `
      <button class="tab" role="tab" aria-selected="${state.words.tab === id}" data-act="words-tab" data-tab="${id}">
        ${label}${done[id] ? `<span class="tab-check">✓</span>` : ""}
      </button>`).join("")}</div>`;
  }

  function wordsView() {
    ensureWordOrders();
    let task = "";
    if (state.words.tab === "match") task = matchTask();
    if (state.words.tab === "gap") task = gapTask();
    if (state.words.tab === "sort") task = sortTask();
    const p = stationProgress("words");
    return `
      <section class="view activity-view">
        <div class="activity-shell">
          ${viewHead("Stop 2 · Word Lab", "Word Lab", "Collect the words that help animals survive the cold. Three small tasks, one big word bank.", backButton(), "butterfly")}
          ${wordTabs()}
          <div class="feedback" id="wordsFeedback" role="status" aria-live="polite"></div>
          ${task}
          <details class="glossary">
            <summary>Winter word bank · 20 key words <span class="ru-hand">— зимний словарик</span></summary>
            <div class="glossary-grid">
              ${GLOSSARY.map((g) => `<div class="glossary-item"><b>${g.en}</b><span>${g.ru}</span><em>${g.def}</em></div>`).join("")}
            </div>
          </details>
          ${p.done ? completeBanner("Word Lab", "You matched, filled and sorted like a word scientist.", "grammar", "Grammar Camp") : ""}
        </div>
      </section>`;
  }

  function taskNote(en, ru) {
    return `<div class="task-note en"><span>${en}</span></div><div class="task-note"><span>${ru}</span></div>`;
  }

  function matchTask() {
    const animals = state.words.animalOrder.map((id) => {
      const a = ANIMALS[id];
      const matched = state.words.matched.includes(id);
      return `<button class="match-card${matched ? " matched" : ""}${state.words.selectedAnimal === id ? " selected" : ""}" data-act="match-animal" data-animal="${id}" ${matched ? "disabled" : ""}>
        <span class="mini-portrait">${portraitSVG(id, "", "face")}</span>
        <span class="animal-name">${a.short}</span>
        ${matched ? `<span class="tick">${ICONS.check}</span>` : ""}
      </button>`;
    }).join("");
    const clues = state.words.clueOrder.map((clue) => {
      const pair = MATCH_PAIRS.find((p) => p.clue === clue);
      const matched = state.words.matched.includes(pair.animal);
      return `<button class="match-card${matched ? " matched" : ""}" data-act="match-clue" data-clue="${esc(clue)}" ${matched ? "disabled" : ""}>
        <span class="clue-text">${clue}</span>
        ${matched ? `<span class="tick">${ICONS.check}</span>` : ""}
      </button>`;
    }).join("");
    return `
      ${taskNote("Read the clue. Then choose the animal it belongs to.", "Прочитай подсказку. Выбери животное, которому она подходит. Сначала нажми на животное, потом на подсказку.")}
      <div class="match-layout">
        <div class="match-col">
          <div class="match-col-head">Animals</div>
          ${animals}
        </div>
        <div class="match-col">
          <div class="match-col-head clues">Winter survival clues</div>
          ${clues}
        </div>
      </div>
      <p class="ru-hand" style="margin-top:12px">Совпало: ${state.words.matched.length} из ${MATCH_PAIRS.length}.</p>`;
  }

  function gapTask() {
    const used = new Set(state.words.gapSolved.map((i) => GAP_FILL[i].answer));
    const sentences = GAP_FILL.map((item, i) => {
      const solved = state.words.gapSolved.includes(i);
      return `<div class="gap-sentence">
        ${esc(item.before)}
        <button class="gap-blank${solved ? " filled" : ""}" data-act="gap-blank" data-index="${i}" ${solved ? "disabled" : ""} aria-label="Gap ${i + 1}">
          ${solved ? esc(item.answer) : `<span class="ghost">choose</span>`}
        </button>
        ${esc(item.after)}
      </div>`;
    }).join("");
    const bank = GAP_WORDS.map((word) => {
      const isUsed = used.has(word);
      return `<button class="word-chip${state.words.gapSelected === word ? " selected" : ""}${isUsed ? " used" : ""}" data-act="gap-word" data-word="${word}" ${isUsed ? "disabled" : ""}>${word}</button>`;
    }).join("");
    return `
      ${taskNote("Choose a word, then click a gap. Two words are extra — they are not needed.", "Выбери слово, затем нажми на пропуск. Два слова — лишние, они не понадобятся.")}
      <div class="gap-list">${sentences}</div>
      <div class="word-bank">
        <span class="word-bank-label">Word bank · ${state.words.gapSolved.length} / ${GAP_FILL.length}</span>
        ${bank}
      </div>`;
  }

  function sortTask() {
    const solved = new Set(state.words.sortSolved);
    const groups = SORT_GROUPS.map((g) => {
      const placed = SORT_WORDS.filter((w) => w.group === g.id && solved.has(w.word));
      return `<div class="sort-group" data-act="sort-group" data-group="${g.id}" role="button" tabindex="0">
        <h4>${g.title}</h4>
        <div class="ru">${g.ru}</div>
        <div class="sort-drop">${placed.map((w) => `<span class="word-chip correct">${w.word}</span>`).join("") || `<span class="ru-hand" style="opacity:.55">слова появятся здесь</span>`}</div>
      </div>`;
    }).join("");
    const bank = SORT_WORDS.filter((w) => !solved.has(w.word)).map((w) => `
      <button class="word-chip${state.words.sortSelected === w.word ? " selected" : ""}" data-act="sort-word" data-word="${w.word}">${w.word}</button>`).join("");
    return `
      ${taskNote("Choose a word, then click the group where it belongs.", "Выбери слово, затем нажми на группу, к которой оно относится.")}
      <div class="sort-layout">${groups}</div>
      <div class="word-bank">
        <span class="word-bank-label">Words to sort · ${state.words.sortSolved.length} / ${SORT_WORDS.length}</span>
        ${bank || `<span class="ru-hand">Все слова разобраны!</span>`}
      </div>`;
  }

  /* ---------------- grammar camp ---------------- */

  const GRAMMAR_META = {
    do: {
      label: "Do or Does?",
      title: "Do or Does?",
      intro: "Choose the question word. Look at the subject: one animal or many?",
      noteEn: "Plural subject → do. One animal (he / she / it) → does.",
      noteRu: "Много животных → do. Одно животное (he / she / it) → does. После does глагол стоит без -s: Does a fox have…?",
      items: DO_DOES
    },
    link: {
      label: "Link it!",
      title: "Link it!",
      intro: "Connect the ideas like a scientist: reason, result, time, condition or alternative.",
      noteEn: "because = why · so = result · when = time · if = condition · instead = alternative · until = up to that time",
      noteRu: "because — потому что; so — поэтому; when — когда; if — если; instead — вместо этого; until — до тех пор пока.",
      items: LINK_IT
    },
    compare: {
      label: "Compare it!",
      title: "Compare it!",
      intro: "Compare two things, or describe one thing. The ending changes!",
      noteEn: "small → smaller · little → less · warm → warmer · not as much as",
      noteRu: "Сравниваем два предмета: smaller, warmer, less. Если сравнения нет, оставляем обычное прилагательное: 12 inches thick.",
      items: COMPARE_IT
    }
  };

  function grammarTabs() {
    return `<div class="tabs" role="tablist" aria-label="Grammar tasks">${Object.entries(GRAMMAR_META).map(([id, meta]) => {
      const done = state.grammar.solved[id].length === meta.items.length;
      return `<button class="tab" role="tab" aria-selected="${state.grammar.tab === id}" data-act="grammar-tab" data-tab="${id}">${meta.label}${done ? `<span class="tab-check">✓</span>` : ""}</button>`;
    }).join("")}</div>`;
  }

  function grammarView() {
    const meta = GRAMMAR_META[state.grammar.tab];
    const solved = state.grammar.solved[state.grammar.tab];
    const p = stationProgress("grammar");
    const items = meta.items.map((q, i) => {
      const isSolved = solved.includes(i);
      const optionList = q.options || (state.grammar.tab === "do" ? ["Do", "Does"] : []);
      const options = optionList.map((opt) => `<button class="opt${isSolved && opt === q.answer ? " correct" : ""}" data-act="grammar-opt" data-task="${state.grammar.tab}" data-index="${i}" data-value="${esc(opt)}" ${isSolved ? "disabled" : ""}>${opt}</button>`).join("");
      let text = q.sentence;
      if (state.grammar.tab === "do") {
        text = text.replace("___", `<span class="blank">${isSolved ? q.answer : "___"}</span>`);
      } else if (state.grammar.tab === "link") {
        text = (q.before ? esc(q.before) + " " : "") + `<span class="blank">${isSolved ? q.answer : "___"}</span> ` + esc(q.after);
      } else {
        text = esc(q.sentence).replace("___", `<span class="blank">${isSolved ? q.answer : "___"}</span>`);
      }
      return `<div class="q-card${isSolved ? " solved" : ""}">
        <div class="q-head"><span class="q-num">${i + 1}</span><div class="q-text">${text}</div></div>
        <div class="q-options">${options}</div>
        ${isSolved ? `<div class="q-why en">${q.why}</div>` : ""}
      </div>`;
    }).join("");
    return `
      <section class="view activity-view">
        <div class="activity-shell">
          ${viewHead("Stop 3 · Grammar Camp", "Grammar Camp", "Small words, big jobs. Choose the form that makes the sentence work.", backButton(), "bird")}
          ${grammarTabs()}
          ${taskNote(meta.noteEn, meta.noteRu)}
          <div class="feedback" id="grammarFeedback" role="status" aria-live="polite"></div>
          <div class="grammar-list">${items}</div>
          <p class="ru-hand" style="margin-top:10px">Решено: ${solved.length} из ${meta.items.length}.</p>
          ${p.done ? completeBanner("Grammar Camp", "Do, does, because, so, smaller — all in the right place.", "logic", "Logic Lodge") : ""}
        </div>
      </section>`;
  }

  /* ---------------- logic lodge ---------------- */

  function logicTabs() {
    const done = {
      riddle: state.logic.riddleSolved.length === RIDDLES.length,
      chain: state.logic.chainDone.length === CHAINS.length,
      odd: state.logic.oddSolved.length === ODD_ONE.length
    };
    return `<div class="tabs" role="tablist" aria-label="Logic tasks">
      <button class="tab" role="tab" aria-selected="${state.logic.tab === "riddle"}" data-act="logic-tab" data-tab="riddle">Who am I?${done.riddle ? `<span class="tab-check">✓</span>` : ""}</button>
      <button class="tab" role="tab" aria-selected="${state.logic.tab === "chain"}" data-act="logic-tab" data-tab="chain">Cause → Effect${done.chain ? `<span class="tab-check">✓</span>` : ""}</button>
      <button class="tab" role="tab" aria-selected="${state.logic.tab === "odd"}" data-act="logic-tab" data-tab="odd">Odd one out${done.odd ? `<span class="tab-check">✓</span>` : ""}</button>
    </div>`;
  }

  function logicView() {
    ensureChainOrders();
    let task = "";
    if (state.logic.tab === "riddle") task = riddleTask();
    if (state.logic.tab === "chain") task = chainTask();
    if (state.logic.tab === "odd") task = oddTask();
    const p = stationProgress("logic");
    return `
      <section class="view activity-view">
        <div class="activity-shell">
          ${viewHead("Stop 4 · Logic Lodge", "Logic Lodge", "Read carefully, find the clue, and follow the chain of cause and effect.", backButton(), "fox")}
          ${logicTabs()}
          <div class="feedback" id="logicFeedback" role="status" aria-live="polite"></div>
          ${task}
          ${p.done ? completeBanner("Logic Lodge", "You cracked the riddles, built the chains and spotted every odd one out.", "create", "Make a Page") : ""}
        </div>
      </section>`;
  }

  function riddleTask() {
    if (state.logic.riddleIndex >= RIDDLES.length) {
      return `<div class="riddle-wrap">
        <div class="riddle-card">
          <div class="riddle-mark">★</div>
          <h3 style="font-size:2rem;margin:6px 0 4px">All five riddles solved!</h3>
          <p>You listened for the clues: body, behaviour, home, and the clever tricks animals use.</p>
          <div class="riddle-actions"><button class="btn btn-ghost btn-small" data-act="riddle-restart">Play again</button></div>
        </div>
      </div>`;
    }
    const r = RIDDLES[state.logic.riddleIndex];
    const solved = state.logic.riddleSolved.includes(state.logic.riddleIndex);
    const options = r.options.map((id) => `
      <button class="riddle-opt${solved && id === r.answer ? " correct" : ""}" data-act="riddle-opt" data-animal="${id}" ${solved ? "disabled" : ""}>
        <span class="riddle-portrait">${portraitSVG(id, "", "face")}</span>
        <span>${ANIMALS[id].short}</span>
      </button>`).join("");
    return `<div class="riddle-wrap">
      <div class="riddle-count">Riddle ${state.logic.riddleIndex + 1} of ${RIDDLES.length}</div>
      <div class="riddle-card">
        <div class="riddle-mark">“</div>
        <blockquote>${r.clue}</blockquote>
        <div class="riddle-options">${options}</div>
        ${solved ? `<div class="riddle-why"><strong>Yes!</strong> ${r.why}</div><div class="riddle-actions"><button class="btn btn-primary" data-act="riddle-next">Next riddle ${ICONS.arrow}</button></div>` : ""}
      </div>
    </div>`;
  }

  function chainTask() {
    const chain = CHAINS[state.logic.chainTab];
    const progress = state.logic.chainProgress[chain.id] || 0;
    const order = state.logic.chainOrders[chain.id];
    const done = state.logic.chainDone.includes(chain.id);
    const tabs = `<div class="chain-tabs" role="tablist" aria-label="Cause and effect chains">${CHAINS.map((c, i) => `
      <button class="chain-tab" role="tab" aria-selected="${state.logic.chainTab === i}" data-act="chain-tab" data-index="${i}">
        ${c.title}${state.logic.chainDone.includes(c.id) ? `<span class="chain-done">✓</span>` : ""}
      </button>`).join("")}</div>`;
    const slots = chain.steps.map((step, i) => {
      const filled = i < progress;
      return `<div class="chain-slot${filled ? " filled" : ""}">
        <span class="slot-num">${filled ? i + 1 : i + 1}</span>
        <span class="slot-text">${filled ? step : (i === progress ? "What happens first?" : "Next…")}</span>
      </div>`;
    }).join("");
    const pool = order.filter((i) => i >= progress).map((i) => `
      <button class="chain-card" data-act="chain-card" data-step="${i}">${chain.steps[i]}</button>`).join("");
    return `${tabs}
      ${taskNote("Click the step that happens first, then the next one. Build the whole chain.", "Нажимай на карточки в правильном порядке: что случилось сначала, что потом.")}
      <div class="chain-board">
        <div class="chain-slots">${slots}</div>
        <div class="chain-pool">${done ? `<div class="chain-sentence">✓ ${chain.sentence}</div>` : pool}</div>
      </div>
      ${!done && progress > 0 ? `<button class="btn btn-ghost btn-small chain-reset" data-act="chain-reset">Reset this chain</button>` : ""}
    `;
  }

  function oddTask() {
    const rows = ODD_ONE.map((round, i) => {
      const solved = state.logic.oddSolved.includes(i);
      const words = round.words.map((w) => `<button class="odd-word${solved && w === round.answer ? " correct" : ""}" data-act="odd-word" data-round="${i}" data-word="${esc(w)}" ${solved ? "disabled" : ""}>${w}</button>`).join("");
      return `<div class="odd-row">
        <div class="odd-prompt">Round ${i + 1} · Which one does not belong?</div>
        <div class="odd-words">${words}</div>
        ${solved ? `<div class="odd-why">${round.why}</div>` : ""}
      </div>`;
    }).join("");
    return `${taskNote("Find the word that does not belong to the group. Be ready to say why.", "Найди слово, которое не подходит к остальным. Объясни почему.")}
      <div class="odd-list">${rows}</div>`;
  }

  /* ---------------- create ---------------- */

  function actionById(id) {
    return ACTIONS.find((a) => a.id === id) || ACTIONS[0];
  }

  function createAnswer() {
    const animal = ANIMALS[state.create.animal];
    return (animal.createYes && animal.createYes[state.create.action]) || "NO";
  }

  function createQuestion() {
    const animal = ANIMALS[state.create.animal];
    return `Do ${animal.plural} ${actionById(state.create.action).text} to keep warm?`;
  }

  function createLabel(answer) {
    if (answer === "YES_SORT") return `YES! <span class="small">(SORT OF)</span>`;
    if (answer === "BOTH") return `YES <span class="small">AND NO!</span>`;
    return ANSWER_LABEL[answer];
  }

  function bookPageHTML() {
    const animal = ANIMALS[state.create.animal];
    const answer = createAnswer();
    const name = state.name.trim() || "You";
    return `<div class="book-page" id="bookPage" style="--page-color:${PAGE_TINTS[state.create.animal] || animal.color}">
      <div class="page-kicker"><span>My winter page</span><span>Do animals keep warm?</span></div>
      <h3 class="page-question">${esc(createQuestion())}</h3>
      <div class="page-art">
        <div class="page-portrait">${portraitSVG(state.create.animal)}</div>
        <div class="page-prop">${propSVG(state.create.action)}</div>
      </div>
      <div class="page-answer">${createLabel(answer)}</div>
      <p class="page-fact">${animal.fact}</p>
      <div class="page-byline"><span>by ${esc(name)}</span><span>Winter Explorer page</span></div>
    </div>`;
  }

  function createView() {
    const animal = ANIMALS[state.create.animal];
    const options = CREATE_OPTIONS[state.create.animal];
    const animalOptions = CREATE_ANIMALS.map((id) => `<option value="${id}" ${id === state.create.animal ? "selected" : ""}>${ANIMALS[id].name}</option>`).join("");
    const actionOptions = options.map((id) => `<option value="${id}" ${id === state.create.action ? "selected" : ""}>${actionById(id).text}</option>`).join("");
    const p = stationProgress("create");
    return `
      <section class="view create-view">
        <div class="activity-top">
          <div class="activity-title">
            <span class="kicker">Stop 5 · Make a Page</span>
            <h2>Make your own page</h2>
            <p>Pick an animal. Pick a silly action. The book answer appears automatically — then read the real science and print your page.</p>
          </div>
          <div class="activity-side">
            <span class="activity-mascot">${portraitSVG("frog", "", "face")}</span>
            ${backButton()}
          </div>
        </div>
        <div class="create-grid">
          <div class="create-form">
            <div class="field">
              <label for="createName">Your name</label>
              <input id="createName" type="text" maxlength="24" placeholder="e.g. Mila" value="${esc(state.name)}" autocomplete="off">
            </div>
            <div class="field">
              <label for="createAnimal">Choose an animal</label>
              <select id="createAnimal">${animalOptions}</select>
            </div>
            <div class="field">
              <label for="createAction">Choose a silly action</label>
              <select id="createAction">${actionOptions}</select>
            </div>
            <div class="form-actions">
              <button class="btn btn-accent btn-small" data-act="create-surprise">Surprise me</button>
              <button class="btn btn-primary btn-small" data-act="create-print">Print my page</button>
            </div>
            <p class="form-note">Every animal has one real winter trick hidden among the silly actions. Read the answer, then check the science paragraph.</p>
            <div class="create-tip">Подсказка: название животного — во множественном числе, поэтому вопрос начинается с <b>Do</b></div>
          </div>
          <div>
            ${bookPageHTML()}
            <div class="form-actions no-print" style="justify-content:flex-end">
              <button class="btn btn-ghost btn-small" data-act="create-finish">${p.done ? "Page saved ✓" : "I'm happy with this page"}</button>
              ${Object.values(state.stars).filter(Boolean).length === 5 ? `<button class="btn btn-teal btn-small" data-act="open-cert">Certificate ${ICONS.arrow}</button>` : ""}
            </div>
          </div>
        </div>
      </section>`;
  }

  function refreshBookPage() {
    const old = document.getElementById("bookPage");
    if (old) old.outerHTML = bookPageHTML();
  }

  /* ---------------- certificate ---------------- */

  function certificateView() {
    const total = Object.values(state.stars).filter(Boolean).length;
    if (total < 5) {
      return `<section class="view"><div class="quiz-summary">
        <h2>Almost there!</h2>
        <p>Collect all five stars to unlock your Winter Explorer certificate.</p>
        <div class="summary-actions"><button class="btn btn-primary" data-act="nav" data-view="trail">Back to trail</button></div>
      </div></section>`;
    }
    const name = state.name.trim() || "You";
    const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    return `<section class="view cert-wrap">
      <div class="certificate" id="certificate">
        <div class="cert-kicker">Do Frogs Drink Hot Chocolate? · Winter Survival Lab</div>
        <h2>Winter Explorer</h2>
        <div class="cert-sub">This certificate is proudly awarded to</div>
        <div class="cert-name" id="certName">${esc(name)}</div>
        <p>for reading, guessing, matching, sorting, comparing and thinking like a scientist about 13 cold-weather animals.</p>
        <div class="cert-stars">${ICONS.star}${ICONS.star}${ICONS.star}${ICONS.star}${ICONS.star}</div>
        <p><strong>13</strong> animal questions · <strong>8</strong> matches · <strong>8</strong> gaps · <strong>9</strong> sorted words · <strong>17</strong> grammar choices · <strong>13</strong> logic puzzles · <strong>1</strong> page made</p>
        <div class="cert-frog">${portraitSVG("frog", "", "face")}</div>
        <div class="cert-seal">PROFESSOR<br>FROG<br>APPROVES</div>
        <p style="font-size:.8rem;color:rgba(47,43,38,.55);margin-top:14px">${date}</p>
        <div class="cert-foot"><span>${ICONS.snow}</span><em>Keep warm. Stay curious.</em><span>${ICONS.snow}</span></div>
      </div>
      <div class="no-print" style="width:100%;max-width:800px;margin:18px auto 0">
        <div class="cert-name-field">
          <label for="certNameInput">Name on the certificate</label>
          <input id="certNameInput" type="text" maxlength="24" value="${esc(state.name)}" placeholder="Your name">
        </div>
        <div class="cert-actions">
          <button class="btn btn-ghost btn-small" data-act="nav" data-view="trail">Back to trail</button>
          <button class="btn btn-primary btn-small" data-act="cert-print">Print certificate ${ICONS.arrow}</button>
        </div>
      </div>
    </section>`;
  }

  /* ---------------- shared blocks ---------------- */

  function completeBanner(title, text, nextView, nextLabel) {
    return `<div class="complete-banner">
      <span class="big-star">${ICONS.star}</span>
      <div><h3>${title} complete!</h3><p>${text}</p></div>
      <div class="banner-actions">
        <button class="btn btn-ghost btn-small" data-act="nav" data-view="trail">Trail</button>
        ${nextView ? `<button class="btn btn-primary btn-small" data-act="nav" data-view="${nextView}">${nextLabel} ${ICONS.arrow}</button>` : ""}
      </div>
    </div>`;
  }

  /* ---------------- render ---------------- */

  const VIEWS = {
    home: homeView,
    trail: trailView,
    quiz: quizView,
    words: wordsView,
    grammar: grammarView,
    logic: logicView,
    create: createView,
    certificate: certificateView
  };

  function render() {
    ensureWordOrders();
    ensureChainOrders();
    const view = VIEWS[state.view] || homeView;
    main.innerHTML = view();
    renderStars();
  }

  /* ---------------- events ---------------- */

  function feedback(elId, message, bad) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = message;
    el.classList.toggle("bad", !!bad);
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 10 || rect.top > window.innerHeight - 30) toast(message);
  }

  function handleNav(btn) {
    const view = btn.dataset.view;
    if (view) go(view);
  }

  function handleQuizAnswer(btn) {
    if (state.quiz.revealed) return;
    const value = btn.dataset.value;
    const id = QUIZ_IDS[state.quiz.index];
    const animal = ANIMALS[id];
    const correct = quizIsCorrect(animal, value);
    state.quiz.selected = value;
    state.quiz.revealed = true;
    state.quiz.answers.push({ id, value, correct });
    awardStars();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleQuizNext() {
    state.quiz.index++;
    state.quiz.selected = null;
    state.quiz.revealed = false;
    if (state.quiz.index >= MAX_QUIZ) {
      state.quiz.index = MAX_QUIZ;
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleQuizRestart() {
    state.quiz = { index: 0, selected: null, revealed: false, answers: [] };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleMatchAnimal(id) {
    if (state.words.matched.includes(id)) return;
    state.words.selectedAnimal = state.words.selectedAnimal === id ? null : id;
    render();
  }

  function handleMatchClue(clue) {
    if (!state.words.selectedAnimal) {
      feedback("wordsFeedback", "Choose an animal first, then click its clue.", true);
      return;
    }
    const pair = MATCH_PAIRS.find((p) => p.clue === clue);
    if (!pair) return;
    if (pair.animal === state.words.selectedAnimal) {
      state.words.matched.push(pair.animal);
      state.words.selectedAnimal = null;
      awardStars();
      render();
      feedback("wordsFeedback", "Yes! That clue belongs to the " + ANIMALS[pair.animal].short.toLowerCase() + ".");
    } else {
      feedback("wordsFeedback", "Not that one. Try another clue for the " + ANIMALS[state.words.selectedAnimal].short.toLowerCase() + ".", true);
    }
  }

  function handleGapWord(word) {
    if (state.words.gapSolved.some((i) => GAP_FILL[i].answer === word)) return;
    state.words.gapSelected = word;
    render();
  }

  function handleGapBlank(index) {
    if (state.words.gapSolved.includes(index)) return;
    const word = state.words.gapSelected;
    if (!word) {
      feedback("wordsFeedback", "Choose a word from the word bank first.", true);
      return;
    }
    if (GAP_FILL[index].answer === word) {
      state.words.gapSolved.push(index);
      state.words.gapSelected = null;
      awardStars();
      render();
      feedback("wordsFeedback", "Perfect fit! " + GAP_FILL[index].answer + " belongs there.");
    } else {
      feedback("wordsFeedback", "Not quite — “" + word + "” does not fit this sentence. Try another gap.", true);
    }
  }

  function handleSortGroup(group) {
    const word = state.words.sortSelected;
    if (!word) {
      feedback("wordsFeedback", "Choose a word first, then click its group.", true);
      return;
    }
    const item = SORT_WORDS.find((w) => w.word === word);
    if (!item) return;
    if (item.group === group) {
      state.words.sortSolved.push(word);
      state.words.sortSelected = null;
      awardStars();
      render();
      feedback("wordsFeedback", "Yes! “" + word + "” is a " + group + " word.");
    } else {
      feedback("wordsFeedback", "That is not the right group for “" + word + "”. Try again.", true);
    }
  }

  function handleGrammarOpt(task, index, value, btn) {
    const meta = GRAMMAR_META[task];
    if (!meta || state.grammar.solved[task].includes(index)) return;
    const q = meta.items[index];
    if (q.answer === value) {
      state.grammar.solved[task].push(index);
      awardStars();
      render();
      feedback("grammarFeedback", "Correct! " + q.why);
    } else {
      btn.classList.add("wrong");
      window.setTimeout(() => btn.classList.remove("wrong"), 420);
      feedback("grammarFeedback", "Not this one. " + (task === "do" ? "Look at the subject: one animal or many?" : "Read the whole sentence and ask what job the missing word does."), true);
    }
  }

  function handleRiddleOpt(animal, btn) {
    const r = RIDDLES[state.logic.riddleIndex];
    if (!r || state.logic.riddleSolved.includes(state.logic.riddleIndex)) return;
    if (r.answer === animal) {
      state.logic.riddleSolved.push(state.logic.riddleIndex);
      state.logic.riddleChosen = animal;
      state.logic.riddleCorrect = true;
      awardStars();
      render();
      feedback("logicFeedback", "Yes! " + r.why);
    } else {
      btn.classList.add("wrong");
      window.setTimeout(() => btn.classList.remove("wrong"), 420);
      feedback("logicFeedback", "Not this one. Look for the clue about the animal's body or behaviour.", true);
    }
  }

  function handleRiddleNext() {
    state.logic.riddleIndex++;
    state.logic.riddleChosen = null;
    state.logic.riddleCorrect = false;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleChainCard(step, btn) {
    const chain = CHAINS[state.logic.chainTab];
    const progress = state.logic.chainProgress[chain.id] || 0;
    if (progress >= chain.steps.length) return;
    if (step === progress) {
      state.logic.chainProgress[chain.id] = progress + 1;
      if (progress + 1 === chain.steps.length && !state.logic.chainDone.includes(chain.id)) {
        state.logic.chainDone.push(chain.id);
        awardStars();
      }
      render();
      feedback("logicFeedback", progress + 1 === chain.steps.length ? "Chain complete! " + chain.sentence : "Good — that step comes next.");
    } else {
      btn.classList.add("wrong");
      window.setTimeout(() => btn.classList.remove("wrong"), 420);
      feedback("logicFeedback", "Not yet. Ask: what has to happen first?", true);
    }
  }

  function handleChainReset() {
    const chain = CHAINS[state.logic.chainTab];
    if (state.logic.chainDone.includes(chain.id)) return;
    state.logic.chainProgress[chain.id] = 0;
    state.logic.chainOrders[chain.id] = shuffle(chain.steps.map((_, i) => i));
    render();
    feedback("logicFeedback", "Fresh chain. Start with what happens first.");
  }

  function handleOddWord(round, word, btn) {
    const r = ODD_ONE[round];
    if (!r || state.logic.oddSolved.includes(round)) return;
    if (r.answer === word) {
      state.logic.oddSolved.push(round);
      awardStars();
      render();
      feedback("logicFeedback", "Exactly! " + r.why);
    } else {
      btn.classList.add("wrong");
      window.setTimeout(() => btn.classList.remove("wrong"), 420);
      feedback("logicFeedback", "That word belongs to the group. Look for the one that is different.", true);
    }
  }

  function handleCreatePrint() {
    state.create.pageMade = true;
    save();
    awardStars();
    render();
    window.setTimeout(() => window.print(), 120);
  }

  function handleCreateFinish() {
    state.create.pageMade = true;
    save();
    awardStars();
    render();
    toast("Your page is saved. Print it whenever you like.");
  }

  function handleCreateSurprise() {
    const animal = CREATE_ANIMALS[Math.floor(Math.random() * CREATE_ANIMALS.length)];
    const options = CREATE_OPTIONS[animal];
    const action = options[Math.floor(Math.random() * options.length)];
    state.create.animal = animal;
    state.create.action = action;
    render();
    toast("Surprise! A new winter page.");
  }

  function handleOpenCert() {
    const total = Object.values(state.stars).filter(Boolean).length;
    if (total < 5) {
      toast("Collect all 5 stars first!");
      return;
    }
    go("certificate");
  }

  function onClick(event) {
    const btn = event.target.closest("[data-act]");
    if (!btn) return;
    const act = btn.dataset.act;

    if (act === "nav") return handleNav(btn);
    if (act === "help") return openHelp(btn.dataset.tab || "play");
    if (act === "quiz-answer") return handleQuizAnswer(btn);
    if (act === "quiz-next") return handleQuizNext();
    if (act === "quiz-restart") return handleQuizRestart();
    if (act === "words-tab") { state.words.tab = btn.dataset.tab; return render(); }
    if (act === "match-animal") return handleMatchAnimal(btn.dataset.animal);
    if (act === "match-clue") return handleMatchClue(btn.dataset.clue);
    if (act === "gap-word") return handleGapWord(btn.dataset.word);
    if (act === "gap-blank") return handleGapBlank(Number(btn.dataset.index));
    if (act === "sort-word") { state.words.sortSelected = btn.dataset.word; return render(); }
    if (act === "sort-group") return handleSortGroup(btn.dataset.group);
    if (act === "grammar-tab") { state.grammar.tab = btn.dataset.tab; return render(); }
    if (act === "grammar-opt") return handleGrammarOpt(btn.dataset.task, Number(btn.dataset.index), btn.dataset.value, btn);
    if (act === "logic-tab") { state.logic.tab = btn.dataset.tab; return render(); }
    if (act === "riddle-opt") return handleRiddleOpt(btn.dataset.animal, btn);
    if (act === "riddle-next") return handleRiddleNext();
    if (act === "riddle-restart") { state.logic.riddleIndex = 0; state.logic.riddleSolved = []; return render(); }
    if (act === "chain-tab") { state.logic.chainTab = Number(btn.dataset.index); return render(); }
    if (act === "chain-card") return handleChainCard(Number(btn.dataset.step), btn);
    if (act === "chain-reset") return handleChainReset();
    if (act === "odd-word") return handleOddWord(Number(btn.dataset.round), btn.dataset.word, btn);
    if (act === "create-surprise") return handleCreateSurprise();
    if (act === "create-print") return handleCreatePrint();
    if (act === "create-finish") return handleCreateFinish();
    if (act === "open-cert") return handleOpenCert();
    if (act === "cert-print") { window.setTimeout(() => window.print(), 80); return; }
  }

  function onChange(event) {
    const target = event.target;
    if (target.id === "createAnimal") {
      state.create.animal = target.value;
      if (!CREATE_OPTIONS[state.create.animal].includes(state.create.action)) {
        state.create.action = CREATE_OPTIONS[state.create.animal][0];
      }
      render();
      return;
    }
    if (target.id === "createAction") {
      state.create.action = target.value;
      refreshBookPage();
      return;
    }
    if (target.id === "createName") {
      state.name = target.value;
      save();
      refreshBookPage();
      return;
    }
    if (target.id === "certNameInput") {
      state.name = target.value;
      save();
      const certName = document.getElementById("certName");
      if (certName) certName.textContent = state.name.trim() || "You";
    }
  }

  function onInput(event) {
    const target = event.target;
    if (target.id === "createName") {
      state.name = target.value;
      save();
      const byline = document.querySelector("#bookPage .page-byline span");
      if (byline) byline.textContent = "by " + (state.name.trim() || "You");
    }
    if (target.id === "certNameInput") {
      state.name = target.value;
      save();
      const certName = document.getElementById("certName");
      if (certName) certName.textContent = state.name.trim() || "You";
    }
  }

  /* ---------------- help modal ---------------- */

  let lastFocus = null;
  let helpPlayHTML = "";

  function openModal(html) {
    lastFocus = document.activeElement;
    modalBody.innerHTML = html;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function openHelp(tab = "play") {
    const play = `<div class="help-steps">
      <div class="help-step"><b>1 · Guess</b><span>Read the silly question and choose YES or NO before you peek.</span></div>
      <div class="help-step"><b>2 · Check</b><span>Flip to the answer, read the science and collect the key word.</span></div>
      <div class="help-step"><b>3 · Play</b><span>Match, fill, sort, compare, and build cause-and-effect chains.</span></div>
      <div class="help-step"><b>4 · Make</b><span>Create your own book page and print it.</span></div>
    </div>
    <p class="ru-hand">Вопросы и задания — на английском. Подсказки — по-русски. Можно проходить в любом порядке; звёзды дают за завершённые остановки.</p>
    <h3>What do the buttons do?</h3>
    <p><strong>YES! / NO!</strong> — make a guess. You can retry a station at any time. <strong>Star meter</strong> — five stops, five stars. <strong>For grown-ups</strong> — a ready lesson plan and answer notes.</p>`;
    helpPlayHTML = play;

    const grown = `<p><strong>Book:</strong> <em>Do Frogs Drink Hot Chocolate? How Animals Keep Warm</em> by Etta Kaner, illustrated by John Martz (Owlkids, 2018/2021). The book is a 13-question pattern: silly anthropomorphic question → big YES!/NO! → real adaptation explained in 2–4 sentences.</p>
    <h3>45-minute lesson</h3>
    <ol class="lesson-plan">
      <li><strong>Warm up (5 min):</strong> Show the cover. Ask: “Do frogs drink hot chocolate? Why not?” Elicit “cold-blooded / frozen / winter”.</li>
      <li><strong>Read & guess (12 min):</strong> Do the YES or NO station in pairs. Pairs must say <em>why</em> before they click.</li>
      <li><strong>Word Lab (10 min):</strong> Match, gap fill, sort. Drill the chunks <em>huddle, blubber, burrow, fluffed up</em>.</li>
      <li><strong>Grammar Camp (8 min):</strong> Focus on do/does and <em>so / because / when / if</em>. Ask students to read the full sentence aloud.</li>
      <li><strong>Logic Lodge (5 min):</strong> Riddles and one cause-effect chain. Ask students to justify the order.</li>
      <li><strong>Make a Page (5 min + homework):</strong> Students create and print a page; swap pages and read a partner's.</li>
    </ol>
    <h3>Answer notes</h3>
    <p><strong>YES:</strong> penguin, butterfly, polar bear (sort of: den), squirrel (sort of: tail), macaque, honeybee, bird (yes and no), guanaco (sort of: tucked legs). <strong>NO:</strong> frog, fox, turtle, whale, tuatara.</p>
    <p><strong>Grammar focus:</strong> do + plural; does + singular; <em>so</em> = result; <em>because</em> = reason; <em>when</em> = time; <em>if</em> = condition; <em>instead</em> = alternative; <em>until</em> = end point. Comparatives: smaller, warmer, less, thicker; <em>not as much as</em>.</p>
    <p><strong>Differentiation:</strong> weaker readers can do the matching and riddles first; stronger students can retell a full page without looking at the fact. Mixed pairs work well for the gap fill and chain tasks.</p>
    <p style="font-size:.8rem;opacity:.7">Full vocabulary and grammar analysis: see <code>analysis.md</code> and <code>teacher-guide.md</code> in the project folder.</p>`;

    openModal(`
      <h2 id="modalTitle">How to play</h2>
      <div class="tabs" role="tablist" aria-label="Help sections" style="margin-top:8px">
        <button class="tab" role="tab" aria-selected="${tab === "play"}" data-modal-tab="play">How to play</button>
        <button class="tab" role="tab" aria-selected="${tab === "grownups"}" data-modal-tab="grownups">For grown-ups</button>
      </div>
      <div id="modalPanel">${tab === "grownups" ? grown : play}</div>
      <div class="danger-zone">
        <p>Progress is saved in this browser only.</p>
        <button class="link-danger" data-act="reset-progress">Reset all progress</button>
      </div>
    `);
  }

  function renderHelpTab(tab) {
    modalBody.querySelectorAll("[data-modal-tab]").forEach((b) => {
      b.setAttribute("aria-selected", String(b.dataset.modalTab === tab));
    });
    const panel = document.getElementById("modalPanel");
    if (!panel) return;
    if (tab === "grownups") {
      panel.innerHTML = `<p><strong>Book:</strong> <em>Do Frogs Drink Hot Chocolate? How Animals Keep Warm</em> by Etta Kaner, illustrated by John Martz (Owlkids, 2018/2021).</p>
        <h3>45-minute lesson</h3>
        <ol class="lesson-plan">
          <li><strong>Warm up (5 min):</strong> Show the cover. Ask: “Do frogs drink hot chocolate? Why not?”</li>
          <li><strong>Read & guess (12 min):</strong> YES or NO station in pairs; say why before clicking.</li>
          <li><strong>Word Lab (10 min):</strong> Match, gap fill, sort. Drill <em>huddle, blubber, burrow, fluffed up</em>.</li>
          <li><strong>Grammar Camp (8 min):</strong> Do/does and <em>so / because / when / if</em>; read full sentences aloud.</li>
          <li><strong>Logic Lodge (5 min):</strong> Riddles and one cause-effect chain; justify the order.</li>
          <li><strong>Make a Page (5 min + homework):</strong> Create, print, swap and read.</li>
        </ol>
        <h3>Answer notes</h3>
        <p><strong>YES:</strong> penguin, butterfly, polar bear (sort of), squirrel (sort of), macaque, honeybee, bird (yes and no), guanaco (sort of). <strong>NO:</strong> frog, fox, turtle, whale, tuatara.</p>
        <p><strong>Grammar:</strong> do + plural; does + singular; <em>so</em> = result; <em>because</em> = reason; <em>when</em> = time; <em>if</em> = condition; <em>instead</em> = alternative; <em>until</em> = end point. Comparatives: smaller, warmer, less; <em>not as much as</em>.</p>
        <p><strong>Differentiation:</strong> weaker readers start with matching and riddles; stronger students retell a page without the fact. Mixed pairs for gap fill and chains.</p>
        <p style="font-size:.8rem;opacity:.7">Full vocabulary and grammar analysis: <code>analysis.md</code>, <code>teacher-guide.md</code>.</p>`;
    } else {
      panel.innerHTML = helpPlayHTML;
    }
  }

  function resetProgress() {
    if (!window.confirm("Reset all stars and start from the cover?")) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    state = freshState();
    save();
    closeModal();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- wiring ---------------- */

  main.addEventListener("click", onClick);
  main.addEventListener("change", onChange);
  main.addEventListener("input", onInput);
  main.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = event.target.closest('[role="button"][data-act]');
    if (!target) return;
    event.preventDefault();
    target.click();
  });

  modalBody.addEventListener("click", (event) => {
    const tabBtn = event.target.closest("[data-modal-tab]");
    if (tabBtn) return renderHelpTab(tabBtn.dataset.modalTab);
    const reset = event.target.closest('[data-act="reset-progress"]');
    if (reset) return resetProgress();
  });

  document.getElementById("helpBtn").addEventListener("click", () => openHelp("play"));
  const brandBtn = document.querySelector(".brand");
  if (brandBtn) brandBtn.addEventListener("click", () => go("home"));
  modalClose.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(); });
  document.addEventListener("keydown", (event) => {
    if (backdrop.hidden) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focusables = Array.from(modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ---------------- boot ---------------- */

  loadSaved();
  syncBrand();
  renderStars();
  render();
})();

