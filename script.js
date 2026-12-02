const magdyPenaltyImageUrl = "";
const makeQ = (t, q, o, a, h, m, e, v) => ({
  type: t,
  question: q,
  options: o || [],
  answer: a,
  supportHint: h,
  mmarkAdvice: m,
  explanation: e,
  visual: v || ""
});

const baseFacile = [
  makeQ("CHOISIS", "Quelle est la première étape pour trouver la médiane d'une série ?", ["Ranger les données dans l'ordre croissant", "Calculer la moyenne", "Trouver le maximum"], "Ranger les données dans l'ordre croissant", "Classe du plus petit au plus grand.", "Astuce M.MARK : Toujours ordonner d'abord.", "On range les données dans l'ordre croissant ou décroissant."),
  makeQ("COMPLETE", "La valeur qui divise les données ordonnées en deux moitiés égales s'appelle la ________.", null, "médiane", "Elle est au milieu après classement.", "Astuce M.MARK : Écris médiane.", "La médiane partage la série en deux moitiés égales."),
  makeQ("CHOISIS", "Combien de points clés résume un diagramme en boîte ?", ["5 points clés", "3 points clés", "2 points clés"], "5 points clés", "Min, Q1, médiane, Q3, Max.", "Astuce M.MARK : Compte les 5 repères.", "Un diagramme en boîte résume la série en 5 points clés."),
  makeQ("COMPLETE", "Série 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21 : quel est le minimum ?", null, "5", "La plus petite valeur.", "Astuce M.MARK : Plus petit nombre = 5.", "Le minimum est 5."),
  makeQ("CHOISIS", "Série 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21 : quel est le maximum ?", ["21", "18", "15"], "21", "La plus grande valeur.", "Astuce M.MARK : Plus grande valeur = 21.", "Le maximum est 21."),
  makeQ("COMPLETE", "Le segment à gauche reliant le minimum à Q1 s'appelle la ________.", null, "moustache inférieure", "À gauche vers les petites valeurs.", "Astuce M.MARK : Écris moustache inférieure.", "C'est la moustache inférieure."),
  makeQ("CHOISIS", "De quel point à quel point va la moustache supérieure à droite ?", ["De Q3 au maximum", "Du minimum à Q1", "Du minimum à la médiane"], "De Q3 au maximum", "À droite vers le maximum.", "Astuce M.MARK : De Q3 au maximum.", "La moustache supérieure relie Q3 au maximum."),
  makeQ("COMPLETE", "Combien de lignes verticales forment le rectangle (la boîte) ?", null, "3", "Q1, médiane et Q3.", "Astuce M.MARK : Écris 3.", "On trace 3 lignes verticales puis on les relie."),
  makeQ("CHOISIS", "Série 11 ; 7 ; 6 ; 4 ; 9 : quelle est la médiane ?", ["7", "6", "9"], "7", "Ordre : 4 ; 6 ; 7 ; 9 ; 11.", "Astuce M.MARK : Valeur centrale = 7.", "La médiane est 7."),
  makeQ("COMPLETE", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quelle est la médiane ?", null, "12", "4ème valeur sur 7.", "Astuce M.MARK : 3 avant et 3 après -> 12.", "La médiane est 12.")
];

const baseDifficile = [
  makeQ("COMPLETE", "Données 12 ; 20 ; 10 ; 6 ; 8 ; 14 : calcule la médiane.", null, "11", "Ordre : 6 ; 8 ; 10 ; 12 ; 14 ; 20 -> (10 + 12) / 2.", "Astuce M.MARK : 22 / 2 = 11.", "Médiane = (10 + 12) / 2 = 11."),
  makeQ("CHOISIS", "Série 11 ; 7 ; 6 ; 4 ; 9 : quel est le rang de la médiane ?", ["3ème", "2ème", "4ème"], "3ème", "Classe : 4 ; 6 ; 7 ; 9 ; 11.", "Astuce M.MARK : 7 est en 3ème position.", "Le rang de la médiane est 3ème."),
  makeQ("COMPLETE", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quel est Q1 ?", null, "7", "Moitié inférieure : 5 ; 7 ; 8.", "Astuce M.MARK : Milieu de 5 ; 7 ; 8 = 7.", "Q1 est 7."),
  makeQ("CHOISIS", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quel est Q3 ?", ["18", "15", "21"], "18", "Moitié supérieure : 15 ; 18 ; 21.", "Astuce M.MARK : Milieu de 15 ; 18 ; 21 = 18.", "Q3 est 18."),
  makeQ("COMPLETE", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : calcule la médiane.", null, "6.5", "(6 + 7) / 2.", "Astuce M.MARK : 13 / 2 = 6.5.", "Médiane = (6 + 7) / 2 = 6.5."),
  makeQ("CHOISIS", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : quel est le calcul de Q1 ?", ["(3 + 5) / 2 = 4", "(6 + 7) / 2 = 6.5", "(8 + 8) / 2 = 8"], "(3 + 5) / 2 = 4", "Moitié inférieure : 2 ; 3 ; 5 ; 6.", "Astuce M.MARK : Moyenne de 3 et 5 = 4.", "Q1 = (3 + 5) / 2 = 4."),
  makeQ("COMPLETE", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : quel est Q3 ?", null, "8", "Moitié supérieure : 7 ; 8 ; 8 ; 9.", "Astuce M.MARK : (8 + 8) / 2 = 8.", "Q3 est 8."),
  makeQ("CHOISIS", "Extrémités de la moustache supérieure ?", ["De 21 à 24", "De 10 à 12", "De 12 à 21"], "De 21 à 24", "De Q3 (21) à Max (24).", "Astuce M.MARK : De 21 à 24.", "Elle va de 21 à 24.", "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24"),
  makeQ("COMPLETE", "De quel nombre à quel nombre va la moustache inférieure ?", null, "10 à 12", "De Min (10) à Q1 (12).", "Astuce M.MARK : De 10 à 12.", "Elle va de 10 à 12.", "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24"),
  makeQ("CHOISIS", "Données 12 ; 20 ; 10 ; 6 ; 8 ; 14 : pair ou impair ?", ["Pair", "Impair"], "Pair", "Il y a 6 valeurs.", "Astuce M.MARK : 6 est pair.", "Il y a 6 valeurs, donc pair.")
];

const baseNabil = [
  makeQ("COMPLETE", "Précision max : Série 8 ; 6 ; 2 ; 3 ; 7 ; 5 ; 3 ; 9 en ordre croissant (avec ;).", null, "2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9", "Classe les 8 valeurs avec précision.", "Astuce M.MARK : Garde les deux 3.", "Ordre croissant : 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9."),
  makeQ("CHOISIS", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : valeur exacte de Q1 ?", ["4", "3", "5"], "4", "Moitié inférieure : 2 ; 3 ; 3 ; 5 -> (3 + 5) / 2.", "Astuce M.MARK : (3 + 5) / 2 = 4.", "Q1 = 4."),
  makeQ("COMPLETE", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : médiane exacte ?", null, "5.5", "(5 + 6) / 2.", "Astuce M.MARK : 11 / 2 = 5.5.", "Médiane = 5.5."),
  makeQ("CHOISIS", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : valeur exacte de Q3 ?", ["7.5", "8", "7"], "7.5", "Moitié supérieure : 6 ; 7 ; 8 ; 9 -> (7 + 8) / 2.", "Astuce M.MARK : 15 / 2 = 7.5.", "Q3 = 7.5."),
  makeQ("COMPLETE", "Précision max : Échelle 10 à 32, boîte 14-22, médiane 18, max 26 : quel est le max ?", null, "26", "Extrémité droite.", "Astuce M.MARK : Maximum = 26.", "Le maximum est 26.", "10 -- 12 -- 14 -- 16 -- 18 -- 20 -- 22 -- 24 -- 26 -- 28 -- 30 -- 32"),
  makeQ("CHOISIS", "Précision max : Boîte entre 14 et 22, médiane à 18 : largeur exacte de la boîte ?", ["8", "4", "12"], "8", "Q3 - Q1 = 22 - 14.", "Astuce M.MARK : 22 - 14 = 8.", "Largeur = 22 - 14 = 8.", "Q1 = 14 | Médiane = 18 | Q3 = 22"),
  makeQ("COMPLETE", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : médiane ?", null, "18", "4ème valeur sur 7.", "Astuce M.MARK : Centre = 18.", "La médiane est 18."),
  makeQ("CHOISIS", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : quel est Q1 ?", ["12", "14", "10"], "12", "Moitié inférieure : 10 ; 12 ; 14.", "Astuce M.MARK : Milieu = 12.", "Q1 est 12."),
  makeQ("COMPLETE", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : quel est Q3 ?", null, "22", "Moitié supérieure : 20 ; 22 ; 26.", "Astuce M.MARK : Milieu = 22.", "Q3 est 22."),
  makeQ("CHOISIS", "Précision max : Q1 = 12 et Q3 = 21 : écart interquartile exact (Q3 - Q1) ?", ["9", "11", "33"], "9", "21 - 12.", "Astuce M.MARK : 21 - 12 = 9.", "Q3 - Q1 = 9.")
];

const expand40 = (arr, tag) => Array.from({ length: 40 }, (_, i) => {
  const src = arr[i % arr.length];
  return makeQ(
    src.type,
    `[${tag} #${i + 1}] ${src.question}`,
    src.options.length ? [...src.options] : null,
    src.answer,
    src.supportHint,
    src.mmarkAdvice,
    src.explanation,
    src.visual
  );
});

const questionBanks = {
  facile: expand40(baseFacile, "Facile"),
  difficile: expand40(baseDifficile, "Difficile"),
  nabil: expand40(baseNabil, "Mohamed nabil")
};

let activeQuestions = questionBanks.facile;
let currentDifficulty = "facile";
let idx = 0, score = 0, tLeft = 120, tInt = null, isDraw = false, penColor = "#1e293b", eraser = false;

const byId = id => document.getElementById(id);
const gameContainer = byId("game-container");
const quizScreen = byId("quiz-screen");
const endScreen = byId("end-screen");
const restartBtn = byId("restart-btn");
const nextBtn = byId("next-btn");
const qCounter = byId("question-counter");
const tDisp = byId("timer-display");
const sDisp = byId("score-display");
const qBadge = byId("q-type");
const qText = byId("question-text");
const vAid = byId("visual-aid");
const optsBox = byId("options-container");
const inpBox = byId("input-container");
const cInp = byId("complete-input");
const subBtn = byId("submit-complete-btn");
const supBtn = byId("support-btn");
const markBtn = byId("mmark-btn");
const hBox = byId("help-box");
const fbOverlay = byId("feedback-overlay");
const fbContent = document.querySelector(".feedback-content");
const tBadge = byId("team-badge");
const fbTitle = byId("feedback-title");
const fbExp = byId("feedback-explanation");
const fScore = byId("final-score-text");
const openPad = byId("open-scratchpad-btn");
const padModal = byId("scratchpad-modal");
const closePad = byId("close-pad-btn");
const clearPad = byId("clear-pad-btn");
const eraseBtn = byId("eraser-btn");
const cBtns = document.querySelectorAll(".pen-color");
const canvas = byId("scratchpad-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;

const manUtdLogoUrl = "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg";
const manCityLogoUrl = "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg";

function updateLevelBanner() {
  let tag = byId("active-level-banner");
  if (!tag && qBadge && qBadge.parentNode) {
    tag = document.createElement("div");
    tag.id = "active-level-banner";
    tag.className = "level-banner-tag";
    qBadge.parentNode.insertBefore(tag, qBadge);
  }
  if (!tag) return;
  if (currentDifficulty === "nabil") {
    tag.textContent = "Mohamed nabil — ماشاءالله (الأصعب والأدق)";
    tag.classList.remove("hidden");
  } else {
    tag.textContent = "";
    tag.classList.add("hidden");
  }
}

function createDifficultyScreen() {
  if (!gameContainer || byId("difficulty-screen")) return;
  const screen = document.createElement("div");
  screen.id = "difficulty-screen";
  screen.className = "card difficulty-screen";

  const title = document.createElement("h2");
  title.className = "difficulty-title";
  title.textContent = "Choisis le niveau de difficulté";
  screen.appendChild(title);

  const list = document.createElement("div");
  list.className = "difficulty-list";

  [
    { key: "facile", label: "1. Facile", sub: "", note: "", cls: "diff-facile" },
    { key: "difficile", label: "2. Difficile", sub: "", note: "", cls: "diff-difficile" },
    { key: "nabil", label: "3. Mohamed nabil", sub: "ماشاءالله", note: "المستوى الأصعب والأدق • Le plus dur & précis", cls: "diff-nabil" }
  ].forEach(lvl => {
    const btn = document.createElement("button");
    btn.className = "diff-btn " + lvl.cls;
    btn.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;";

    const s1 = document.createElement("span");
    s1.textContent = lvl.label;
    btn.appendChild(s1);

    if (lvl.sub) {
      const s2 = document.createElement("span");
      s2.textContent = lvl.sub;
      s2.style.cssText = "font-size:0.92rem;color:#fde047;";
      btn.appendChild(s2);
    }

    if (lvl.note) {
      const s3 = document.createElement("span");
      s3.textContent = lvl.note;
      s3.style.cssText = "font-size:0.78rem;color:#fef08a;opacity:0.95;";
      btn.appendChild(s3);
    }

    btn.onclick = () => startLevel(lvl.key);
    list.appendChild(btn);
  });

  screen.appendChild(list);
  gameContainer.insertBefore(screen, quizScreen);
}

function startLevel(k) {
  currentDifficulty = k;
  activeQuestions = questionBanks[k] || questionBanks.facile;
  idx = 0;
  score = 0;
  updateLevelBanner();

  const d = byId("difficulty-screen");
  if (d) d.classList.add("hidden");
  if (endScreen) endScreen.classList.add("hidden");
  if (quizScreen) quizScreen.classList.remove("hidden");
  loadQ();
}

function clearPenalty() {
  const el = byId("magdy-penalty-box");
  if (el) el.remove();
}

function showPenalty() {
  clearPenalty();
  if (!fbContent || !fbTitle) return;
  const box = document.createElement("div");
  box.id = "magdy-penalty-box";
  box.className = "penalty-box";
  box.style.cssText = "width:220px;height:auto;flex-direction:column;";

  if (magdyPenaltyImageUrl.trim()) {
    const img = document.createElement("img");
    img.src = magdyPenaltyImageUrl.trim();
    img.style.cssText = "width:100%;height:100px;object-fit:cover;";
    box.appendChild(img);
  } else {
    const b = document.createElement("div");
    b.textContent = "PENALTY 1990";
    b.style.cssText = "width:100%;padding:16px 8px;background:#15803d;color:#fff;font-weight:900;";
    box.appendChild(b);
  }

  const cap = document.createElement("div");
  cap.textContent = "متنسكش جول مجدي عبد الغني في كأس العالم";
  cap.style.cssText = "background:#0f172a;color:#fde047;font-size:0.78rem;font-weight:bold;padding:6px 8px;";
  box.appendChild(cap);
  fbContent.insertBefore(box, fbTitle);
}

function showClub(isUtd) {
  if (!tBadge) return;
  tBadge.innerHTML = "";
  const img = document.createElement("img");
  img.src = isUtd ? manUtdLogoUrl : manCityLogoUrl;
  img.onerror = () => {
    img.remove();
    const d = document.createElement("div");
    d.textContent = isUtd ? "MAN UNITED" : "MAN CITY";
    d.style.fontWeight = "900";
    tBadge.appendChild(d);
  };
  tBadge.appendChild(img);
}

function drawClock() {
  if (tDisp) {
    tDisp.textContent = String(Math.floor(tLeft / 60)).padStart(2, "0") + ":" + String(tLeft % 60).padStart(2, "0");
  }
}

function startClock() {
  clearInterval(tInt);
  tLeft = 120;
  if (tDisp) tDisp.classList.remove("warning");
  drawClock();
  tInt = setInterval(() => {
    tLeft--;
    drawClock();
    if (tLeft <= 20 && tDisp) tDisp.classList.add("warning");
    if (tLeft <= 0) {
      clearInterval(tInt);
      onTimeout();
    }
  }, 1000);
}

function renderWrong(q, pre) {
  clearPenalty();
  if (tBadge) {
    tBadge.className = "team-badge man-city";
    showClub(false);
  }
  if (fbTitle) {
    fbTitle.textContent = "INCORRECT RÉPONSE";
    fbTitle.className = "title-incorrect";
  }
  if (fbExp) {
    fbExp.innerHTML =
      (pre ? pre + "<br>" : "") +
      '<div class="pre-correction-note">À mes connaissances</div><br>Réponse correcte : <strong>' +
      q.answer +
      "</strong><br>" +
      q.explanation;
  }
}

function onTimeout() {
  if (padModal) padModal.classList.add("hidden");
  if (fbOverlay) fbOverlay.classList.remove("hidden");
  renderWrong(activeQuestions[idx], "Temps écoulé !");
}

function loadQ() {
  const q = activeQuestions[idx];
  if (qCounter) qCounter.textContent = "Question " + (idx + 1) + " / " + activeQuestions.length;
  if (sDisp) sDisp.textContent = "Score : " + score;
  if (qBadge) qBadge.textContent = q.type;
  if (qText) qText.textContent = q.question;
  if (hBox) hBox.classList.add("hidden");
  if (fbOverlay) fbOverlay.classList.add("hidden");
  clearPenalty();
  clearPadFn();

  if (vAid) {
    if (q.visual) {
      vAid.textContent = q.visual;
      vAid.classList.remove("hidden");
    } else {
      vAid.classList.add("hidden");
    }
  }

  if (q.type === "CHOISIS") {
    if (optsBox) {
      optsBox.classList.remove("hidden");
      optsBox.innerHTML = "";
      q.options.forEach(o => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = o;
        btn.onclick = () => checkAns(o);
        optsBox.appendChild(btn);
      });
    }
    if (inpBox) inpBox.classList.add("hidden");
  } else {
    if (optsBox) optsBox.classList.add("hidden");
    if (inpBox) inpBox.classList.remove("hidden");
    if (cInp) {
      cInp.value = "";
      cInp.focus();
    }
  }
  startClock();
}

if (subBtn) {
  subBtn.onclick = () => {
    const v = cInp ? cInp.value.trim() : "";
    if (v) checkAns(v);
  };
}

if (cInp) {
  cInp.onkeypress = e => {
    if (e.key === "Enter" && subBtn) subBtn.click();
  };
}

if (supBtn) {
  supBtn.onclick = () => {
    if (hBox) {
      hBox.innerHTML = "<strong>SUPPORT :</strong> " + activeQuestions[idx].supportHint;
      hBox.classList.remove("hidden");
    }
  };
}

if (markBtn) {
  markBtn.onclick = () => {
    if (hBox) {
      hBox.innerHTML = "<strong>الاستشارة M.MARK :</strong> " + activeQuestions[idx].mmarkAdvice;
      hBox.classList.remove("hidden");
    }
  };
}

const stripArt = s =>
  s
    .trim()
    .toLowerCase()
    .replace(/^(le|la|les)\s+/i, "")
    .replace(/^l'\s*/i, "")
    .trim();

function checkAns(ans) {
  clearInterval(tInt);
  if (padModal) padModal.classList.add("hidden");
  const q = activeQuestions[idx];
  const ok = stripArt(ans) === stripArt(q.answer);
  if (fbOverlay) fbOverlay.classList.remove("hidden");

  if (ok) {
    score++;
    if (sDisp) sDisp.textContent = "Score : " + score;
    if (tBadge) {
      tBadge.className = "team-badge man-utd";
      showClub(true);
    }
    showPenalty();
    if (fbTitle) {
      fbTitle.textContent = "CORRECT RÉPONSE";
      fbTitle.className = "title-correct";
    }
    if (fbExp) fbExp.textContent = q.explanation;
  } else {
    renderWrong(q, "");
  }
}

if (nextBtn) {
  nextBtn.onclick = () => {
    idx++;
    if (idx < activeQuestions.length) {
      loadQ();
    } else {
      if (quizScreen) quizScreen.classList.add("hidden");
      if (endScreen) endScreen.classList.remove("hidden");
      if (fScore) {
        fScore.textContent = "Bravo ! Ton score final est de " + score + " / " + activeQuestions.length;
      }
    }
  };
}

if (restartBtn) {
  restartBtn.onclick = () => {
    idx = 0;
    score = 0;
    if (endScreen) endScreen.classList.add("hidden");
    if (quizScreen) quizScreen.classList.add("hidden");
    const d = byId("difficulty-screen");
    if (d) d.classList.remove("hidden");
  };
}

function resizePad() {
  if (!canvas || !ctx) return;
  const w = canvas.offsetWidth || 300;
  const h = canvas.offsetHeight || 300;
  const d = canvas.width && canvas.height ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
  canvas.width = w;
  canvas.height = h;
  if (d) ctx.putImageData(d, 0, 0);
}

function clearPadFn() {
  if (canvas && ctx && canvas.width && canvas.height) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

if (openPad) {
  openPad.onclick = () => {
    if (padModal) padModal.classList.remove("hidden");
    resizePad();
  };
}

if (closePad) {
  closePad.onclick = () => {
    if (padModal) padModal.classList.add("hidden");
  };
}

if (clearPad) clearPad.onclick = clearPadFn;

cBtns.forEach(b => {
  b.onclick = () => {
    eraser = false;
    if (eraseBtn) eraseBtn.style.outline = "none";
    cBtns.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    penColor = b.getAttribute("data-color") || "#1e293b";
  };
});

if (eraseBtn) {
  eraseBtn.onclick = () => {
    eraser = true;
    cBtns.forEach(x => x.classList.remove("active"));
    eraseBtn.style.outline = "2px solid #fde047";
  };
}

function pos(e) {
  const r = canvas.getBoundingClientRect();
  const t = e.touches && e.touches[0];
  return {
    x: (t ? t.clientX : e.clientX) - r.left,
    y: (t ? t.clientY : e.clientY) - r.top
  };
}

function downFn(e) {
  if (!ctx) return;
  isDraw = true;
  const p = pos(e);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
}

function moveFn(e) {
  if (!isDraw || !ctx) return;
  e.preventDefault();
  const p = pos(e);
  ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
  ctx.strokeStyle = penColor;
  ctx.lineWidth = eraser ? 22 : 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
}

function upFn() {
  if (!ctx) return;
  isDraw = false;
  ctx.closePath();
}

if (canvas) {
  canvas.onmousedown = downFn;
  canvas.onmousemove = moveFn;
  canvas.onmouseup = upFn;
  canvas.onmouseleave = upFn;
  canvas.addEventListener("touchstart", downFn, { passive: false });
  canvas.addEventListener("touchmove", moveFn, { passive: false });
  canvas.addEventListener("touchend", upFn);
}

window.onresize = () => {
  if (padModal && !pa
