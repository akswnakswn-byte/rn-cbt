/* ============================================================
   간호사 국가고시 · NCLEX-RN CBT — 동작 코드 (Vanilla JS, 의존성 없음)
   화면: home(홈) → round sheet(회차 선택) → exam(문제 풀이) → result(채점·해설·CTA)
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.QUIZ_DATA;
  var CTA = window.CTA_LINKS || {};
  var STORE_KEY = "nursingCBT.v1";
  var app = document.getElementById("app");

  var S = {
    view: "home",
    trackId: null,
    roundId: null,
    index: 0,
    answers: [],
    pending: [],
    showExplain: false,
    sheet: null,
    exitAsk: false,
    reviewMode: "wrong",
    startedAt: 0,
    elapsed: 0,
    result: null
  };

  var timerId = null;
  var ctaObserver = null;

  /* ---------- 유틸 ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function track(id) {
    for (var i = 0; i < DATA.tracks.length; i++) {
      if (DATA.tracks[i].id === id) return DATA.tracks[i];
    }
    return null;
  }

  function roundOf(t, roundId) {
    if (!t) return null;
    for (var i = 0; i < t.rounds.length; i++) {
      if (t.rounds[i].id === roundId) return t.rounds[i];
    }
    return null;
  }

  function currentTrack() {
    return track(S.trackId);
  }

  function currentRound() {
    return roundOf(currentTrack(), S.roundId);
  }

  function roundKey(t, r) {
    return r.storeKey || r.id;
  }

  function totalQuestions(t) {
    var n = 0;
    t.rounds.forEach(function (r) {
      n += r.questions.length;
    });
    return n;
  }

  /* 그림(도식) 문제: stem 아래, 선택지 위에 카드형 그림 박스로 렌더링 */
  function diagramHtml(q, cls) {
    if (!q || !q.diagram) return "";
    return (
      '<figure class="q-diagram' + (cls ? " " + cls : "") + '" aria-label="문제 도식">' +
      q.diagram +
      (q.diagramCaption ? "<figcaption>" + esc(q.diagramCaption) + "</figcaption>" : "") +
      "</figure>"
    );
  }

  function mmss(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveStore(patch) {
    try {
      var st = loadStore();
      for (var k in patch) {
        if (Object.prototype.hasOwnProperty.call(patch, k)) st[k] = patch[k];
      }
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch (e) {
      /* 저장이 막혀도 시험은 계속 진행 */
    }
  }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  /* ---------- 채점 ---------- */

  function isCorrect(q, picked) {
    if (!picked || !picked.length) return false;
    if (q.type === "sata") {
      var a = q.answer.slice().sort().join(",");
      var p = picked.slice().sort().join(",");
      return a === p;
    }
    return picked.length === 1 && picked[0] === q.answer;
  }

  function gradeCurrent() {
    var r = currentRound();
    var q = r.questions[S.index];
    S.answers[S.index] = { picked: S.pending.slice(), correct: isCorrect(q, S.pending) };
  }

  function finish() {
    var t = currentTrack();
    var r = currentRound();
    var correct = 0;
    var bySubject = {};
    t.subjects.forEach(function (name) {
      bySubject[name] = { total: 0, correct: 0 };
    });
    r.questions.forEach(function (q, i) {
      bySubject[q.subject].total += 1;
      var a = S.answers[i];
      if (a && a.correct) {
        correct += 1;
        bySubject[q.subject].correct += 1;
      }
    });
    S.elapsed = Math.round((Date.now() - S.startedAt) / 1000);
    S.result = {
      trackId: t.id,
      roundId: r.id,
      storeKey: roundKey(t, r),
      roundLabel: r.label,
      score: Math.round((correct / r.questions.length) * 100),
      correct: correct,
      total: r.questions.length,
      seconds: S.elapsed,
      bySubject: bySubject
    };
    saveResult(S.result);
    S.view = "result";
    render();
    window.scrollTo(0, 0);
  }

  function saveResult(res) {
    var st = loadStore();
    var rec = st.results || {};
    var prev = rec[res.storeKey];
    var entry = {
      score: res.score,
      at: new Date().toISOString()
    };
    if (prev) {
      entry.best = Math.max(prev.best || 0, res.score);
      entry.tries = (prev.tries || 1) + 1;
    } else {
      entry.best = res.score;
      entry.tries = 1;
    }
    rec[res.storeKey] = entry;
    st.results = rec;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  /* ---------- 참고 문헌 및 출제 기준 ---------- */

  function refsHtml() {
    return (
      '<section class="refs" aria-labelledby="refs-title">' +
      '<h2 class="refs-title" id="refs-title">참고 문헌 및 출제 기준</h2>' +
      '<p class="refs-lead">문항은 아래 출제 기준과 표준 교과서를 참고해 새로 썼습니다. 기출 문항의 원문을 복제하지 않았습니다.</p>' +
      '<div class="refs-group">' +
      '<div class="refs-head"><span class="refs-badge en">NCLEX-RN</span><span class="refs-groupname">NCLEX-RN NGN (4회차 · 100문항)</span></div>' +
      '<ol class="refs-list">' +
      '<li><cite>NCSBN</cite>, <i>NCLEX-RN® Examination Test Plan</i> — Next Generation NCLEX Clinical Judgment Measurement Model<span class="refs-note">우선순위·임상판단·SATA 출제 범주 기준</span></li>' +
      '<li><cite>Silvestri, L. A.</cite>, <i>Saunders Comprehensive Review for the NCLEX-RN® Examination</i> (Elsevier)<span class="refs-note">우선순위·위임·약리·전해질</span></li>' +
      '<li><cite>Hinkle, J. L. &amp; Cheever, K. H.</cite>, <i>Brunner &amp; Suddarth\'s Textbook of Medical-Surgical Nursing</i> (Wolters Kluwer)<span class="refs-note">성인·응급·감염</span></li>' +
      '<li><cite>Perry, S. E. et al.</cite>, <i>Maternal Child Nursing Care</i> (Elsevier)<span class="refs-note">모성·소아(태아감시·황산마그네슘·팔로사징)</span></li>' +
      '</ol></div>' +
      '<div class="refs-group">' +
      '<div class="refs-head"><span class="refs-badge">국시</span><span class="refs-groupname">간호사 국가고시 (4회차 · 120문항)</span></div>' +
      '<ol class="refs-list">' +
      '<li><cite>한국보건의료인국가시험원(국시원)</cite>, <i>간호사 국가시험 출제기준</i> — 8개 과목(성인·모성·아동·지역사회·정신·간호관리·기본간호·보건의약관계법규)<span class="refs-note">영역별 문항 배분과 출제 범위 기준</span></li>' +
      '<li><cite>표준 교과서</cite> — 성인·모성·아동·정신·지역사회·간호관리·기본간호학 (국시원 출제기준에서 정한 표준 교재)<span class="refs-note">질환별 간호·기본간호 술기</span></li>' +
      '<li><cite>법제처 현행법령</cite> — 의료법·응급의료에 관한 법률·감염병의 예방 및 관리에 관한 법률 등 <i>보건의약관계법규</i><span class="refs-note">법령 문항은 시행일 기준 현행 조문 확인</span></li>' +
      '</ol></div>' +
      '<p class="refs-foot">문항·해설은 학습용이며 실제 시험의 문항 수·배점과 다를 수 있습니다. 법령·수치는 개정될 수 있으니 최신 고시와 함께 확인하세요.</p>' +
      "</section>"
    );
  }

  /* ---------- 화면: 홈 ---------- */

  function trackProgress(t, results) {
    var done = 0;
    var best = 0;
    t.rounds.forEach(function (r) {
      var rec = results[roundKey(t, r)];
      if (rec) {
        done += 1;
        if (typeof rec.best === "number" && rec.best > best) best = rec.best;
      }
    });
    if (!done) return '<span class="best muted">아직 응시 전 · ' + t.rounds.length + "회차</span>";
    return (
      '<span class="best">' +
      t.rounds.length +
      "회차 중 " +
      done +
      "회 완료" +
      (best ? " · 최고 " + best + "점" : "") +
      "</span>"
    );
  }

  function viewHome() {
    var st = loadStore();
    var results = st.results || {};

    var cards = DATA.tracks
      .map(function (t) {
        return (
          '<button class="track-card" data-action="open-start" data-track="' + t.id + '">' +
          '<div class="track-head"><span class="track-tag">' + esc(t.short) + '</span><span class="track-meta">' + esc(t.tag) + "</span></div>" +
          "<h2>" + esc(t.name) + "</h2>" +
          '<p class="track-desc">' + esc(t.intro) + "</p>" +
          '<div class="track-foot">' + trackProgress(t, results) + '<span class="go">회차 선택 <b>→</b></span></div>' +
          "</button>"
        );
      })
      .join("");

    return (
      '<div class="page home">' +
      '<header class="brand-bar">' +
      '<span class="logo" aria-hidden="true">CBT</span>' +
      '<span class="brand-name">RN CBT<small>국시 · NCLEX</small></span>' +
      "</header>" +
      '<section class="hero">' +
      '<p class="eyebrow">2027년 시험 대비 · 무료</p>' +
      "<h1>국시도 NCLEX도<br><em>실전</em>으로 답한다</h1>" +
      '<p class="hero-sub">간호사 국가고시 4회차 120제 · NCLEX-RN NGN 4회차 100제. 회차를 골라 풀고, 끝나면 회차별 점수와 영역별 정답률까지 남습니다.</p>' +
      "</section>" +
      '<section class="track-list">' + cards + "</section>" +
      refsHtml() +
      '<footer class="site-foot">' +
      '<p class="study-link">전체 문항·해설 한눈에 보기 — ' +
      '<a href="study/index.html">국시 1~4회차 · NCLEX 1~4회차 학습자료</a></p>' +
      "<p><b>학습용 안내</b> 국시원·NCLEX 기출 원문을 복제하지 않고, 임상 경험을 바탕으로 새로 쓴 문제입니다. SATA는 모든 보기가 맞아야 정답으로 채점됩니다. 실제 시험의 문항 수·배점과 다를 수 있습니다.</p>" +
      '<p class="copy">© 2026 간호공부 · 무료 배포용</p>' +
      "</footer>" +
      "</div>"
    );
  }

  /* ---------- 화면: 회차 선택 시트 ---------- */

  function viewSheet() {
    var t = track(S.sheet);
    if (!t) return "";
    var st = loadStore();
    var results = st.results || {};
    var explain = st.prefExplain !== false;
    var en = t.id === "nclex";
    var total = totalQuestions(t);

    var rows = t.rounds
      .map(function (r) {
        var rec = results[roundKey(t, r)];
        var badge = rec
          ? '<span class="round-badge done">' + rec.best + "점 완료</span>"
          : '<span class="round-badge todo">미응시</span>';
        return (
          "<li>" +
          '<button class="round-row" data-action="begin" data-track="' + t.id + '" data-round="' + r.id + '">' +
          '<span class="round-no">' + esc(r.label.replace("회차", "")) + "</span>" +
          '<span class="round-info"><b>' + esc(r.name) + "</b><small>" + r.questions.length + (en ? " items" : "문항") + " · " + (en ? "about " + r.estimateMin + " min" : "약 " + r.estimateMin + "분") + "</small></span>" +
          badge +
          "</button></li>"
        );
      })
      .join("");

    return (
      '<div class="overlay" data-action="close-sheet">' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="회차 선택">' +
      '<button class="sheet-close" data-action="close-sheet" aria-label="닫기">✕</button>' +
      '<p class="eyebrow">' + (en ? "NCLEX-RN NGN Practice Tests" : esc(t.short) + " 모의고사") + "</p>" +
      '<h2 class="sheet-title">' + esc(t.name) + "</h2>" +
      '<div class="sheet-stats">' +
      "<div><b>" + t.rounds.length + "</b><span>" + (en ? "Tests" : "회차") + "</span></div>" +
      "<div><b>" + total + "</b><span>" + (en ? "Items" : "문항") + "</span></div>" +
      "<div><b>" + t.subjects.length + "</b><span>" + (en ? "Domains" : "영역") + "</span></div>" +
      "</div>" +
      '<label class="switch-row">' +
      "<span><b>" + (en ? "Show answer right away" : "즉시 해설 보기") + "</b><small>" + (en ? "See the answer and explanation as soon as you choose" : "보기를 고르면 정답과 해설을 바로 확인합니다") + "</small></span>" +
      '<input type="checkbox" id="explain-toggle" data-action="toggle-explain"' + (explain ? " checked" : "") + ">" +
      '<i class="switch" aria-hidden="true"></i>' +
      "</label>" +
      '<p class="round-lead">' + (en ? "Pick a test. Your best score stays on each one." : "풀고 싶은 회차를 고르세요. 회차별 최고 점수가 여기에 표시됩니다.") + "</p>" +
      '<ul class="round-list">' + rows + "</ul>" +
      '<p class="sheet-note">' + (en ? "You cannot change an answer once you select it. The test only moves forward, like the real exam." : "문제는 한 번 고르면 바꿀 수 없어요. 실제 CBT처럼 앞으로만 진행됩니다.") + "</p>" +
      "</div></div>"
    );
  }

  /* ---------- 화면: 문제 풀이 ---------- */

  function viewExam() {
    var t = currentTrack();
    var r = currentRound();
    var q = r.questions[S.index];
    var en = t.id === "nclex";
    var answered = !!S.answers[S.index];
    var picked = answered ? S.answers[S.index].picked : S.pending;
    var total = r.questions.length;
    var pct = ((S.index + (answered ? 1 : 0)) / total) * 100;

    var choices = q.choices
      .map(function (c, i) {
        var cls = "choice";
        var mark = "";
        if (answered) {
          var correct = q.type === "sata" ? q.answer.indexOf(i) > -1 : q.answer === i;
          var mine = picked.indexOf(i) > -1;
          if (correct) cls += " correct";
          if (mine && !correct) cls += " wrong";
          if (mine) cls += " picked";
          if (correct) mark = '<span class="mark">' + (en ? "Correct" : "정답") + "</span>";
          else if (mine) mark = '<span class="mark">' + (en ? "Your answer" : "내 답") + "</span>";
        } else if (picked.indexOf(i) > -1) {
          cls += " picked";
        }
        return (
          '<button class="' + cls + '" data-action="choose" data-i="' + i + '"' + (answered ? " disabled" : "") + ">" +
          '<span class="num">' + (i + 1) + "</span>" +
          '<span class="text">' + esc(c) + "</span>" + mark +
          "</button>"
        );
      })
      .join("");

    var explain = "";
    if (answered && S.showExplain) {
      var ok = S.answers[S.index].correct;
      explain =
        '<div class="explain ' + (ok ? "ok" : "no") + '">' +
        '<div class="explain-head">' + (ok ? (en ? "Correct" : "정답입니다") : (en ? "Incorrect — the correct answer is " : "아쉬워요, 정답은 ") + (q.type === "sata" ? sataLabel(q.answer) : q.answer + 1) + (en ? "" : "번")) + "</div>" +
        "<p>" + esc(q.explanation) + "</p>" +
        (q.tip ? '<p class="tip"><b>' + (en ? "Key point" : "암기 팁") + "</b> " + esc(q.tip) + "</p>" : "") +
        (q.keyword ? '<p class="keyword">' + esc(q.keyword) + "</p>" : "") +
        "</div>";
    }

    var footBtn = "";
    if (!answered && q.type === "sata") {
      footBtn = '<button class="btn primary" data-action="submit-sata"' + (picked.length ? "" : " disabled") + ">" + (en ? "Check" : "확인") + "</button>";
    } else if (answered && S.showExplain) {
      footBtn = '<button class="btn primary" data-action="next">' + (S.index + 1 >= total ? (en ? "View results" : "결과 보기") : en ? "Next" : "다음 문제") + "</button>";
    } else if (!answered) {
      footBtn = '<span class="foot-hint">' + (en ? "Selecting an answer moves you to the next question" : "보기를 고르면 자동으로 넘어가요") + "</span>";
    }

    return (
      '<div class="page exam">' +
      '<header class="exam-bar">' +
      '<button class="icon-btn" data-action="ask-exit" aria-label="나가기">✕</button>' +
      '<div class="progress-wrap">' +
      '<div class="progress"><span style="width:' + pct.toFixed(1) + '%"></span></div>' +
      '<div class="progress-label"><b>' + esc(r.label) + " · " + (S.index + 1) + " / " + total + "</b><span>" + (en ? total - S.index - 1 + " left" : "남은 " + (total - S.index - 1) + "문항") + "</span></div>" +
      "</div>" +
      '<span class="timer" id="timer">' + mmss(Math.round((Date.now() - S.startedAt) / 1000)) + "</span>" +
      "</header>" +
      '<main class="q-body">' +
      '<div class="q-meta"><span class="chip-subject">' + esc(q.subject) + "</span>" +
      (q.topic ? '<span class="chip-topic">' + esc(q.topic) + "</span>" : "") +
      '<span class="q-type">' + (en ? (q.type === "sata" ? "SATA" : "Multiple choice") : q.type === "sata" ? "복수 정답" : "5지선다") + "</span></div>" +
      '<h2 class="stem">' + esc(q.stem) + "</h2>" +
      (q.keyword ? '<p class="ngn-key"><span>NGN</span>' + esc(q.keyword) + "</p>" : "") +
      (!en && q.type === "sata" ? '<p class="sata-hint">정답을 모두 고른 뒤 확인을 눌러주세요.</p>' : "") +
      diagramHtml(q) +
      '<div class="choices">' + choices + "</div>" +
      explain +
      "</main>" +
      '<footer class="exam-foot">' + footBtn + "</footer>" +
      (S.exitAsk ? exitDialog() : "") +
      "</div>"
    );
  }

  function sataLabel(arr) {
    return arr
      .slice()
      .sort(function (a, b) {
        return a - b;
      })
      .map(function (n) {
        return n + 1;
      })
      .join(", ");
  }

  function exitDialog() {
    return (
      '<div class="overlay" data-action="cancel-exit">' +
      '<div class="dialog" role="dialog" aria-modal="true">' +
      "<h3>그만 풀까요?</h3>" +
      "<p>지금 나가면 푼 문항은 채점되지 않아요.</p>" +
      '<div class="dialog-btns">' +
      '<button class="btn ghost" data-action="cancel-exit">계속 풀기</button>' +
      '<button class="btn danger" data-action="confirm-exit">나가기</button>' +
      "</div></div></div>"
    );
  }

  /* ---------- 화면: 결과 ---------- */

  function scoreTone(score) {
    if (score >= 90) return { msg: "합격 안정권이에요", sub: "이 정도면 실전에서도 흔들리지 않습니다.", cls: "t1" };
    if (score >= 70) return { msg: "합격선 근처까지 왔어요", sub: "틀린 파트만 잡으면 바로 위로 올라갑니다.", cls: "t2" };
    if (score >= 50) return { msg: "절반은 잡았어요", sub: "아래 약점 파트가 다음 목표입니다.", cls: "t3" };
    return { msg: "지금이 시작점이에요", sub: "약점 파트 하나부터 다시 보면 됩니다.", cls: "t4" };
  }

  function ctaCardHtml(tid) {
    if (tid === "rn") {
      return (
        '<section class="cta-card">' +
        '<p class="cta-kicker">국시도 암기표로 정리됩니다</p>' +
        "<h3>약리·Lab·전 과목<br>핵심 암기표 133쪽</h3>" +
        '<p class="cta-sub">시험 직전 30분에 보는 약리 어미·해독제·Lab 수치·전 과목 요약. 크몽 전자책으로 바로 받아보세요.</p>' +
        '<button class="btn cta primary" data-action="cta" data-cta="kmong-nclex">약리·Lab·전 과목 핵심 암기표 133쪽 보기 <span>크몽 전자책 →</span></button>' +
        '<button class="btn cta ghost" data-action="cta" data-cta="naver-premium">매일 10시 간호 핵심 정리 받아보기 <span>네이버 프리미엄콘텐츠 \'간호공부\' →</span></button>' +
        "</section>"
      );
    }
    return (
      '<section class="cta-card">' +
      '<p class="cta-kicker">NCLEX는 암기표로 정리됩니다</p>' +
      "<h3>약리·Lab·전 과목<br>핵심 암기표 133쪽</h3>" +
      '<p class="cta-sub">시험 직전 30분에 보는 약리 어미·해독제·Lab 수치·전 과목 요약. 크몽 전자책으로 바로 받아보세요.</p>' +
      '<button class="btn cta primary" data-action="cta" data-cta="kmong-nclex">약리·Lab·전 과목 핵심 암기표 133쪽 보기 <span>크몽 NCLEX 전자책 →</span></button>' +
      "</section>"
    );
  }

  function nextRoundOf(t, r) {
    for (var i = 0; i < t.rounds.length; i++) {
      if (t.rounds[i].id === r.id) return t.rounds[i + 1] || null;
    }
    return null;
  }

  function viewResult() {
    var t = track(S.result.trackId);
    var r = roundOf(t, S.result.roundId);
    var r0 = S.result;
    var tone = scoreTone(r0.score);

    var bars = t.subjects
      .map(function (name) {
        var d = r0.bySubject[name];
        if (!d.total) return "";
        var rate = Math.round((d.correct / d.total) * 100);
        var weak = rate < 60 ? " weak" : "";
        return (
          '<div class="bar-row' + weak + '">' +
          '<div class="bar-label"><b>' + esc(name) + "</b><span>" + d.correct + "/" + d.total + " · " + rate + "%</span></div>" +
          '<div class="bar"><span style="width:' + rate + '%"></span></div>' +
          "</div>"
        );
      })
      .join("");

    var weakList = t.subjects
      .filter(function (name) {
        var d = r0.bySubject[name];
        return d.total && d.correct / d.total < 0.6;
      })
      .map(function (name) {
        var d = r0.bySubject[name];
        return esc(name) + " " + Math.round((d.correct / d.total) * 100) + "%";
      });

    var weakNote = weakList.length
      ? '<div class="weak-note"><b>약점 파트</b><span>' + weakList.join(" · ") + "</span><em>60% 미만은 붉게 표시했어요</em></div>"
      : '<div class="weak-note ok"><b>약점 없음</b><span>모든 영역 60% 이상</span></div>';

    var wrongCount = r0.total - r0.correct;
    var list = r.questions
      .map(function (q, i) {
        var a = S.answers[i];
        if (S.reviewMode === "wrong" && a && a.correct) return "";
        return reviewItem(t, q, i, a);
      })
      .join("");

    var empty = S.reviewMode === "wrong" && wrongCount === 0 ? '<p class="review-empty">틀린 문제가 없어요. 전체 해설로 복습해 보세요.</p>' : "";

    var primaryCta = "kmong-nclex";
    var primaryLabel = t.id === "rn" ? "국시 핵심 암기표 133쪽 보기" : "NCLEX 핵심 암기표 133쪽 보기";
    var nextR = nextRoundOf(t, r);

    return (
      '<div class="page result">' +
      '<header class="result-head ' + tone.cls + '">' +
      '<p class="eyebrow">' + esc(t.short) + " · " + esc(r.label) + " 결과</p>" +
      '<div class="score-ring"><b>' + r0.score + "</b><span>/100</span></div>" +
      "<h1>" + tone.msg + "</h1>" +
      '<p class="score-sub">' + tone.sub + "</p>" +
      '<p class="score-line">' + r0.total + "문항 중 " + r0.correct + "문항 정답 · " + mmss(r0.seconds) + " 소요</p>" +
      "</header>" +
      '<section class="panel">' +
      '<h2 class="panel-title">영역별 정답률</h2>' + bars + weakNote +
      "</section>" +
      ctaCardHtml(t.id) +
      '<section class="panel review">' +
      '<div class="review-head">' +
      '<h2 class="panel-title">해설 다시 보기</h2>' +
      '<div class="seg">' +
      '<button class="seg-btn' + (S.reviewMode === "wrong" ? " on" : "") + '" data-action="review" data-mode="wrong">틀린 문제 ' + wrongCount + "</button>" +
      '<button class="seg-btn' + (S.reviewMode === "all" ? " on" : "") + '" data-action="review" data-mode="all">전체 해설 ' + r0.total + "</button>" +
      "</div></div>" +
      empty + list +
      "</section>" +
      '<section class="end-actions">' +
      (nextR ? '<button class="btn primary" data-action="next-round" data-track="' + t.id + '" data-round="' + nextR.id + '">' + esc(nextR.label) + " 이어 풀기</button>" : "") +
      '<button class="btn ghost" data-action="restart" data-track="' + t.id + '" data-round="' + r.id + '">이 회차 다시 풀기</button>' +
      '<button class="btn ghost" data-action="share">결과 공유</button>' +
      '<button class="btn ghost" data-action="home">다른 시험 보기</button>' +
      "</section>" +
      '<div class="fixed-cta"><button class="btn cta primary" data-action="cta" data-cta="' + primaryCta + '">' + primaryLabel + " →</button></div>" +
      "</div>"
    );
  }

  function reviewItem(t, q, i, a) {
    var ok = a && a.correct;
    var myAns = a && a.picked.length ? (q.type === "sata" ? sataLabel(a.picked) : a.picked[0] + 1) : "—";
    var corAns = q.type === "sata" ? sataLabel(q.answer) : q.answer + 1;
    var choices = q.choices
      .map(function (c, ci) {
        var isAns = q.type === "sata" ? q.answer.indexOf(ci) > -1 : q.answer === ci;
        var isMine = a && a.picked.indexOf(ci) > -1;
        var cls = isAns ? " ans" : isMine ? " mine" : "";
        return '<li class="rv-choice' + cls + '"><span>' + (ci + 1) + "</span>" + esc(c) + "</li>";
      })
      .join("");
    return (
      '<details class="rv' + (ok ? " ok" : " no") + '">' +
      '<summary><span class="rv-no">' + (i + 1) + "</span>" +
      '<span class="rv-sub">' + esc(q.subject) + " · " + esc(q.stem) + "</span>" +
      '<span class="rv-res">' + (ok ? "정답" : "오답") + "</span>" +
      '<span class="rv-arrow">›</span></summary>' +
      '<div class="rv-body">' +
      '<p class="rv-stem">' + esc(q.stem) + "</p>" +
      diagramHtml(q, "in-review") +
      '<ul class="rv-choices">' + choices + "</ul>" +
      '<p class="rv-row"><b>내 답</b> ' + myAns + " <b>· 정답</b> " + corAns + "</p>" +
      '<p class="rv-exp">' + esc(q.explanation) + "</p>" +
      (q.tip ? '<p class="tip"><b>암기 팁</b> ' + esc(q.tip) + "</p>" : "") +
      (q.keyword ? '<p class="keyword">' + esc(q.keyword) + "</p>" : "") +
      "</div></details>"
    );
  }

  /* ---------- 렌더 ---------- */

  function render() {
    clearInterval(timerId);
    var html = "";
    if (S.view === "home") html = viewHome();
    else if (S.view === "exam") html = viewExam();
    else if (S.view === "result") html = viewResult();
    app.innerHTML = html + (S.sheet ? viewSheet() : "");
    app.className = "view-" + S.view;
    if (S.view === "exam") startTimer();
    if (S.view !== "result") document.body.classList.remove("has-fixed-cta", "cta-inview");
    else document.body.classList.add("has-fixed-cta");
    if (S.view === "result") watchCtaCard();
  }

  /* CTA 카드가 화면에 보이면 하단 고정 바는 숨김 (같은 버튼 중복 방지) */
  function watchCtaCard() {
    if (ctaObserver) {
      ctaObserver.disconnect();
      ctaObserver = null;
    }
    document.body.classList.remove("cta-inview");
    var card = app.querySelector(".cta-card");
    if (!card || typeof IntersectionObserver === "undefined") return;
    ctaObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          document.body.classList.toggle("cta-inview", en.isIntersecting && en.intersectionRatio > 0.5);
        });
      },
      { threshold: [0, 0.5, 0.75] }
    );
    ctaObserver.observe(card);
  }

  function startTimer() {
    var el = document.getElementById("timer");
    if (!el) return;
    timerId = setInterval(function () {
      var node = document.getElementById("timer");
      if (!node) {
        clearInterval(timerId);
        return;
      }
      node.textContent = mmss(Math.round((Date.now() - S.startedAt) / 1000));
    }, 1000);
  }

  /* ---------- 동작 ---------- */

  function openStart(id) {
    S.sheet = id;
    render();
  }

  function begin(trackId, roundId) {
    var t = track(trackId);
    var r = roundOf(t, roundId);
    if (!t || !r) return;
    S.trackId = trackId;
    S.roundId = roundId;
    S.index = 0;
    S.answers = [];
    S.pending = [];
    S.startedAt = Date.now();
    S.sheet = null;
    S.exitAsk = false;
    S.view = "exam";
    var st = loadStore();
    S.showExplain = st.prefExplain !== false;
    render();
    window.scrollTo(0, 0);
  }

  function choose(i) {
    if (S.answers[S.index]) return;
    var r = currentRound();
    var q = r.questions[S.index];
    if (q.type === "sata") {
      var at = S.pending.indexOf(i);
      if (at > -1) S.pending.splice(at, 1);
      else S.pending.push(i);
      render();
      return;
    }
    S.pending = [i];
    gradeCurrent();
    render();
    if (!S.showExplain) {
      setTimeout(function () {
        if (S.view === "exam" && S.answers[S.index]) next();
      }, 220);
    }
  }

  function submitSata() {
    if (!S.pending.length || S.answers[S.index]) return;
    gradeCurrent();
    render();
    if (!S.showExplain) {
      setTimeout(function () {
        if (S.view === "exam" && S.answers[S.index]) next();
      }, 280);
    }
  }

  function next() {
    var r = currentRound();
    if (S.index + 1 >= r.questions.length) {
      finish();
      return;
    }
    S.index += 1;
    S.pending = [];
    render();
    window.scrollTo(0, 0);
  }

  function openCta(key) {
    var map = { "naver-premium": CTA.naverPremium, "kmong-kna": CTA.kmongKna, "kmong-care": CTA.kmongCare, "kmong-nclex": CTA.kmongNclex, "kmong-rn": CTA.kmongRn };
    var url = map[key];
    if (!url) {
      toast(CTA.pendingMessage || "링크 준비 중이에요.");
      return;
    }
    if (CTA.openInNewTab === false) window.location.href = url;
    else window.open(url, "_blank", "noopener");
  }

  function shareResult() {
    var t = track(S.result.trackId);
    var text = t.name + " " + S.result.roundLabel + " " + S.result.score + "점 (" + S.result.total + "문항 중 " + S.result.correct + "정답) · RN CBT";
    if (navigator.share) {
      navigator.share({ title: "RN CBT — 간호사 국시 · NCLEX", text: text }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          toast("결과를 복사했어요");
        },
        function () {
          toast(text);
        }
      );
      return;
    }
    toast(text);
  }

  /* ---------- 이벤트 ---------- */

  app.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var act = el.getAttribute("data-action");

    if (act === "open-start") {
      openStart(el.getAttribute("data-track"));
    } else if (act === "close-sheet") {
      if (e.target !== el && e.target.closest(".sheet")) {
        /* 시트 내부 클릭은 닫지 않음 */
        if (!el.classList.contains("sheet-close")) return;
      }
      S.sheet = null;
      render();
    } else if (act === "begin") {
      begin(el.getAttribute("data-track"), el.getAttribute("data-round"));
    } else if (act === "choose") {
      choose(parseInt(el.getAttribute("data-i"), 10));
    } else if (act === "submit-sata") {
      submitSata();
    } else if (act === "next") {
      next();
    } else if (act === "ask-exit") {
      S.exitAsk = true;
      render();
    } else if (act === "cancel-exit") {
      S.exitAsk = false;
      render();
    } else if (act === "confirm-exit") {
      S.exitAsk = false;
      S.view = "home";
      S.trackId = null;
      S.roundId = null;
      S.answers = [];
      render();
      window.scrollTo(0, 0);
    } else if (act === "review") {
      S.reviewMode = el.getAttribute("data-mode");
      render();
    } else if (act === "restart") {
      begin(el.getAttribute("data-track"), el.getAttribute("data-round"));
    } else if (act === "next-round") {
      begin(el.getAttribute("data-track"), el.getAttribute("data-round"));
    } else if (act === "share") {
      shareResult();
    } else if (act === "home") {
      S.view = "home";
      S.trackId = null;
      S.roundId = null;
      S.result = null;
      S.sheet = null;
      render();
      window.scrollTo(0, 0);
    } else if (act === "cta") {
      openCta(el.getAttribute("data-cta"));
    }
  });

  app.addEventListener("change", function (e) {
    var el = e.target;
    if (el && el.id === "explain-toggle") {
      saveStore({ prefExplain: el.checked });
      S.showExplain = el.checked;
    }
  });

  /* 해시로 바로 시작: index.html#rn / #nclex (회차 선택 시트가 열림) */
  function fromHash() {
    var id = (location.hash || "").replace("#", "").trim();
    if (id && track(id) && S.view === "home") openStart(id);
  }

  window.addEventListener("hashchange", fromHash);

  render();
  fromHash();

  /* 서비스워커: https 또는 localhost에서만 등록 */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
