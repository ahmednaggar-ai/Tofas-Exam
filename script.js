"use strict";

/* نصوص الصفحة بالعربي والإنجليزي */
var UI = {
  ar: {
    title: "امتحان توفاس تدريبي | مستر حسام النجار",
    brandAr: "مستر حسام النجار",
    brandSub: "Mr Hossam Elnaggar",
    badge: "TOFAS — امتحان تدريبي",
    heroTitle: "امتحان توفاس تدريبي <span class=\"en\">JavaScript</span>",
    heroSub: "أسئلة على فصول كيريو من 1 لـ 17. حل وشوف مستواك قبل الامتحان الحقيقي.",
    stat1: "سؤال",
    stat2: "دقيقة",
    stat3: "مستويات",
    rulesTitle: "تعليمات الامتحان",
    rules: [
      "الامتحان <b>20 سؤال</b> اختيار من متعدد، كل سؤال ليه 4 اختيارات وإجابة واحدة بس صح.",
      "الوقت <b>40 دقيقة</b>، والعداد بيبان فوق. لو الوقت خلص الامتحان بيتسلّم لوحده.",
      "الأسئلة على <b>فصول كيريو 1-17</b>: المتغيرات، الشروط، التكرار، الدوال، أنواع البيانات، والمصفوفات.",
      "<b>لازم تجاوب على السؤال</b> عشان تقدر تروح للي بعده. وتقدر ترجع لأي سؤال حليته وتغيّر إجابتك قبل التسليم.",
      "بعد التسليم هتشوف <b>درجتك</b> ومراجعة لكل سؤال فيها الإجابة الصح وشرحها."
    ],
    nameLabel: "اسم الطالب",
    namePh: "اكتب اسمك (مش لازم)",
    sysLabel: "نظام الدراسة",
    sysArT: "عربي",
    sysArS: "المدارس العامة",
    sysEnT: "English",
    sysEnS: "Language Schools",
    sysNote: "الامتحان كله هيظهر بلغة النظام اللي تختاره. الكود هيفضل بالإنجليزي زي ما هو.",
    startBtn: "ابدأ الامتحان",
    barBadge: "امتحان توفاس تدريبي",
    qWord: "سؤال",
    ofWord: "من",
    progressWord: "اتحل:",
    prevBtn: "السابق",
    nextBtn: "التالي",
    gridTitle: "الأسئلة",
    gridDesc: "اللي جاوبته بيتلوّن. تقدر ترجع لأي سؤال حليته، والباقي بيتفتح لما تجاوب اللي قبله.",
    finishBtn: "تسليم الامتحان",
    timeUsed: "الوقت:",
    rightCount: "صح:",
    wrongCount: "غلط:",
    retryBtn: "إعادة الامتحان",
    reviewTitle: "مراجعة الإجابات",
    reviewSub: "إجابتك، والإجابة الصح، وشرح بسيط لكل سؤال.",
    modalTitle: "تسليم الامتحان",
    cancelBtn: "لأ، كمّل",
    confirmBtn: "أيوه، سلّم",
    footer: "<b>مستر حسام النجار</b> · <span dir=\"ltr\">Mr Hossam Elnaggar</span>",
    timerLabel: "الوقت الباقي",
    levelPrefix: "المستوى: ",
    goToQ: "روح للسؤال ",
    qReviewPrefix: "سؤال ",
    statusOk: "صح",
    statusNo: "غلط",
    yourAnswer: "إجابتك: ",
    correctAnswer: "الإجابة الصح: ",
    noAnswer: "ماجاوبتش",
    whyLabel: "الشرح: ",
    confirmUnanswered: function (n) { return "لسه فيه " + n + " سؤال ماتحلّش. عايز تسلّم برضه؟"; },
    confirmAll: "حليت كل الأسئلة. تسلّم دلوقتي؟",
    resWhoDefault: "نتيجتك",
    resWhoName: function (name) { return "نتيجة " + name; },
    timeUpSuffix: " (الوقت خلص واتسلّم لوحده)",
    verdictExcellent: "ممتاز، جاهز للامتحان",
    verdictPass: "ناجح، راجع الأسئلة اللي غلطت فيها",
    verdictRetry: "محتاج تراجع الدروس وتحل تاني"
  },
  en: {
    title: "TOFAS Practice Exam | Mr Hossam Elnaggar",
    brandAr: "Mr Hossam Elnaggar",
    brandSub: "مستر حسام النجار",
    badge: "TOFAS — Practice Exam",
    heroTitle: "TOFAS Practice Exam <span class=\"en\">JavaScript</span>",
    heroSub: "Questions on QUREO chapters 1 to 17. Check your level before the real exam.",
    stat1: "Questions",
    stat2: "Minutes",
    stat3: "Levels",
    rulesTitle: "Instructions",
    rules: [
      "The exam has <b>20 multiple-choice questions</b>. Each one has 4 options and only one is correct.",
      "You have <b>40 minutes</b>. The timer is shown at the top, and the exam is submitted automatically when time runs out.",
      "Topics: <b>QUREO chapters 1-17</b> — variables, conditions, loops, functions, data types and arrays.",
      "<b>You must answer each question</b> before moving to the next one. You can go back and change any answer before submitting.",
      "After submitting you will see <b>your score</b> and a review of every question with the correct answer."
    ],
    nameLabel: "Student name",
    namePh: "Your name (optional)",
    sysLabel: "Study system",
    sysArT: "عربي",
    sysArS: "Public Schools",
    sysEnT: "English",
    sysEnS: "Language Schools",
    sysNote: "The whole exam will be shown in the language you choose. Code stays in English.",
    startBtn: "Start the Exam",
    barBadge: "TOFAS Practice Exam",
    qWord: "Question",
    ofWord: "of",
    progressWord: "Answered:",
    prevBtn: "Previous",
    nextBtn: "Next",
    gridTitle: "Questions",
    gridDesc: "Answered questions are highlighted. You can go back to any of them; the rest unlock as you answer.",
    finishBtn: "Submit the Exam",
    timeUsed: "Time:",
    rightCount: "Correct:",
    wrongCount: "Wrong:",
    retryBtn: "Retake the Exam",
    reviewTitle: "Answer Review",
    reviewSub: "Your answer, the correct answer and a short explanation for each question.",
    modalTitle: "Submit the exam",
    cancelBtn: "No, keep going",
    confirmBtn: "Yes, submit",
    footer: "<b>Mr Hossam Elnaggar</b> · <span dir=\"rtl\">مستر حسام النجار</span>",
    timerLabel: "Time remaining",
    levelPrefix: "Level: ",
    goToQ: "Go to question ",
    qReviewPrefix: "Question ",
    statusOk: "Correct",
    statusNo: "Wrong",
    yourAnswer: "Your answer: ",
    correctAnswer: "Correct answer: ",
    noAnswer: "Not answered",
    whyLabel: "Explanation: ",
    confirmUnanswered: function (n) { return n + " question(s) still unanswered. Submit anyway?"; },
    confirmAll: "You answered every question. Submit now?",
    resWhoDefault: "Your result",
    resWhoName: function (name) { return name + "'s result"; },
    timeUpSuffix: " (time ran out, submitted automatically)",
    verdictExcellent: "Excellent, you're ready",
    verdictPass: "Passed, review the ones you got wrong",
    verdictRetry: "Review the lessons and try again"
  }
};

var TOTAL = QUESTIONS.length;
var EXAM_SECONDS = 40 * 60;
var LANG = "ar";
var LETTERS = { ar: ["أ", "ب", "ج", "د"], en: ["A", "B", "C", "D"] };
var state = {
  current: 0,
  answers: [],
  secondsLeft: EXAM_SECONDS,
  timerId: null,
  finished: false
};

function $(id) { return document.getElementById(id); }

function isNumericLike(s) {
  return /^[0-9a-zA-Z+\-*/().\s"']+$/.test(s) && /[0-9a-zA-Z]/.test(s);
}
function optIsCode(s) {
  if (isNumericLike(s)) return true;
  if (LANG === "en" && /^[A-Za-z][A-Za-z.]*$/.test(s)) return true;
  return false;
}

/* تغيير لغة الصفحة */
function applyLang(lang) {
  LANG = lang;
  var t = UI[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  document.title = t.title;

  var nodes = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute("data-i18n");
    if (t[key] != null) nodes[i].textContent = t[key];
  }
  var footers = document.querySelectorAll("[data-i18n-footer]");
  for (var f = 0; f < footers.length; f++) footers[f].innerHTML = t.footer;

  $("heroTitle").innerHTML = t.heroTitle;
  $("rulesTitle").textContent = t.rulesTitle;
  var list = $("rulesList");
  list.innerHTML = "";
  t.rules.forEach(function (r) {
    var li = document.createElement("li");
    li.innerHTML = r;
    list.appendChild(li);
  });
  $("studentName").setAttribute("placeholder", t.namePh);
  $("timer").setAttribute("aria-label", t.timerLabel);
}

var radios = document.querySelectorAll('input[name="system"]');
for (var r = 0; r < radios.length; r++) {
  radios[r].addEventListener("change", function () { applyLang(this.value); });
}

$("qTotal").textContent = TOTAL;
$("resTotal").textContent = TOTAL;
applyLang("ar");

/* بدء الامتحان */
$("startBtn").addEventListener("click", function () {
  var checked = document.querySelector('input[name="system"]:checked');
  applyLang(checked ? checked.value : "ar");
  state.current = 0;
  state.answers = new Array(TOTAL).fill(null);
  state.secondsLeft = EXAM_SECONDS;
  state.finished = false;
  $("screen-start").classList.add("hidden");
  $("screen-result").classList.add("hidden");
  $("screen-exam").classList.remove("hidden");
  buildGrid();
  renderQuestion();
  updateTimer();
  clearInterval(state.timerId);
  state.timerId = setInterval(tick, 1000);
  window.scrollTo(0, 0);
});

function tick() {
  state.secondsLeft--;
  if (state.secondsLeft <= 0) {
    state.secondsLeft = 0;
    updateTimer();
    finishExam(true);
    return;
  }
  updateTimer();
}

function fmt(sec) {
  var m = Math.floor(sec / 60), s = sec % 60;
  return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
}

function updateTimer() {
  $("timerText").textContent = fmt(state.secondsLeft);
  $("timer").classList.toggle("low", state.secondsLeft < 300);
}

/* عرض السؤال */
function renderQuestion() {
  var t = UI[LANG];
  var entry = QUESTIONS[state.current];
  var q = entry[LANG];

  $("qNow").textContent = state.current + 1;
  var answered = state.answers.filter(function (a) { return a !== null; }).length;
  var pct = Math.round((answered / TOTAL) * 100);
  $("pctText").textContent = pct + "%";
  $("barFill").style.width = pct + "%";

  $("chipTopic").textContent = q.topic;
  var lvl = $("chipLevel");
  lvl.textContent = t.levelPrefix + q.level;
  lvl.className = "lvl " + entry.levelClass;

  $("qText").textContent = q.q;
  var codeEl = $("qCode");
  if (q.code) {
    codeEl.textContent = q.code;
    codeEl.classList.remove("hidden");
  } else {
    codeEl.textContent = "";
    codeEl.classList.add("hidden");
  }

  var box = $("optionsBox");
  box.innerHTML = "";
  q.options.forEach(function (opt, idx) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "opt" + (state.answers[state.current] === idx ? " selected" : "");
    var letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = LETTERS[LANG][idx];
    var txt = document.createElement("span");
    if (optIsCode(opt)) txt.className = "ltr";
    txt.textContent = opt;
    b.appendChild(letter);
    b.appendChild(txt);
    b.addEventListener("click", function () {
      state.answers[state.current] = idx;
      renderQuestion();
    });
    box.appendChild(b);
  });

  $("prevBtn").disabled = state.current === 0;
  // مايقدرش يروح للسؤال اللي بعده غير لما يجاوب الحالي
  // وفي آخر سؤال الزرار بيبقى "تسليم الامتحان"
  var last = state.current === TOTAL - 1;
  var next = $("nextBtn");
  next.textContent = last ? t.finishBtn : t.nextBtn;
  next.className = "btn " + (last ? "btn-red" : "btn-main");
  next.disabled = state.answers[state.current] === null;

  var reach = reachable();
  var nums = $("qGrid").children;
  for (var i = 0; i < nums.length; i++) {
    nums[i].classList.toggle("answered", state.answers[i] !== null);
    nums[i].classList.toggle("current", i === state.current);
    nums[i].disabled = i > reach;
  }
}

// آخر سؤال مسموح يوصله = أول سؤال لسه ماتحلّش
function reachable() {
  for (var i = 0; i < TOTAL; i++) {
    if (state.answers[i] === null) return i;
  }
  return TOTAL - 1;
}

function buildGrid() {
  var grid = $("qGrid");
  grid.innerHTML = "";
  for (var i = 0; i < TOTAL; i++) {
    (function (idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "qnum";
      b.textContent = idx + 1;
      b.setAttribute("aria-label", UI[LANG].goToQ + (idx + 1));
      b.addEventListener("click", function () {
        if (idx > reachable()) return;
        state.current = idx;
        renderQuestion();
        window.scrollTo(0, 0);
      });
      grid.appendChild(b);
    })(i);
  }
}

$("prevBtn").addEventListener("click", function () {
  if (state.current > 0) { state.current--; renderQuestion(); }
});
$("nextBtn").addEventListener("click", function () {
  if (state.answers[state.current] === null) return;
  if (state.current === TOTAL - 1) {
    finishExam(false);
    return;
  }
  state.current++;
  renderQuestion();
});

/* التسليم */
$("finishBtn").addEventListener("click", function () {
  var left = state.answers.filter(function (a) { return a === null; }).length;
  $("confirmText").textContent = left > 0 ? UI[LANG].confirmUnanswered(left) : UI[LANG].confirmAll;
  $("confirmModal").classList.remove("hidden");
});
$("cancelFinish").addEventListener("click", function () {
  $("confirmModal").classList.add("hidden");
});
$("confirmFinish").addEventListener("click", function () {
  $("confirmModal").classList.add("hidden");
  finishExam(false);
});

function answerLine(cls, label, text, isCode) {
  var p = document.createElement("p");
  p.className = "ans " + cls;
  var tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = label;
  var val = document.createElement("span");
  if (isCode) val.className = "ltr";
  val.textContent = text;
  p.appendChild(tag);
  p.appendChild(val);
  return p;
}

function finishExam(timeUp) {
  if (state.finished) return;
  state.finished = true;
  clearInterval(state.timerId);

  var t = UI[LANG];
  var used = EXAM_SECONDS - state.secondsLeft;
  var score = 0;
  state.answers.forEach(function (a, i) {
    if (a === QUESTIONS[i].answer) score++;
  });
  var pct = Math.round((score / TOTAL) * 100);
  var name = $("studentName").value.trim();

  $("resWho").textContent = (name ? t.resWhoName(name) : t.resWhoDefault) + (timeUp ? t.timeUpSuffix : "");
  $("resScore").textContent = score;
  $("resPct").textContent = pct + "%";

  var v = $("resVerdict");
  if (pct >= 85) { v.textContent = t.verdictExcellent; v.className = "verdict excellent"; }
  else if (pct >= 50) { v.textContent = t.verdictPass; v.className = "verdict pass"; }
  else { v.textContent = t.verdictRetry; v.className = "verdict retry"; }

  $("resTime").textContent = fmt(used);
  $("resRight").textContent = score;
  $("resWrong").textContent = TOTAL - score;

  var box = $("reviewBox");
  box.innerHTML = "";
  QUESTIONS.forEach(function (entry, i) {
    var q = entry[LANG];
    var mine = state.answers[i];
    var ok = mine === entry.answer;

    var card = document.createElement("div");
    card.className = "rev " + (ok ? "ok" : "no");

    var head = document.createElement("div");
    head.className = "head";
    var title = document.createElement("b");
    title.textContent = t.qReviewPrefix + (i + 1) + " · " + q.topic;
    var st = document.createElement("span");
    st.className = "st";
    st.textContent = ok ? t.statusOk : t.statusNo;
    head.appendChild(title);
    head.appendChild(st);
    card.appendChild(head);

    var qt = document.createElement("p");
    qt.className = "q";
    qt.textContent = q.q;
    card.appendChild(qt);

    if (q.code) {
      var pre = document.createElement("pre");
      pre.className = "code";
      pre.textContent = q.code;
      card.appendChild(pre);
    }

    if (mine === null) {
      card.appendChild(answerLine("mine-no", t.yourAnswer, t.noAnswer, false));
    } else {
      card.appendChild(answerLine(ok ? "mine-ok" : "mine-no", t.yourAnswer, q.options[mine], optIsCode(q.options[mine])));
    }
    if (!ok) {
      var right = q.options[entry.answer];
      card.appendChild(answerLine("right", t.correctAnswer, right, optIsCode(right)));
    }

    var why = document.createElement("p");
    why.className = "why";
    var wb = document.createElement("b");
    wb.textContent = t.whyLabel;
    why.appendChild(wb);
    why.appendChild(document.createTextNode(q.why));
    card.appendChild(why);

    box.appendChild(card);
  });

  $("screen-exam").classList.add("hidden");
  $("screen-result").classList.remove("hidden");
  window.scrollTo(0, 0);
}

$("retryBtn").addEventListener("click", function () {
  $("screen-result").classList.add("hidden");
  $("screen-start").classList.remove("hidden");
  window.scrollTo(0, 0);
});
