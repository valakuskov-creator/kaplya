(function () {
  const STORAGE_KEY = "kaplya-chem-grade2-v1";
  const DURATION_MS = 2 * 60 * 1000;
  const FEEDBACK_MS = 1100;

  const BANK = [
    {
      text: "Лёд — это…",
      answers: ["замороженная вода", "белый песок", "кусочек стекла", "твёрдый сахар"],
      correct: 0,
      why: "Лёд — это вода, которая замёрзла.",
    },
    {
      text: "Если воду сильно нагреть, она станет…",
      answers: ["паром", "льдом", "солью", "камнем"],
      correct: 0,
      why: "При сильном нагреве вода испаряется и превращается в пар.",
    },
    {
      text: "Что растворяется в горячем чае?",
      answers: ["сахар", "ложка", "камень", "пуговица"],
      correct: 0,
      why: "Сахар растворяется: его не видно, но чай становится сладким.",
    },
    {
      text: "Что происходит с солью в воде?",
      answers: ["она растворяется", "она становится деревом", "она всегда превращается в лёд", "она превращается в песок"],
      correct: 0,
      why: "Соль растворяется в воде, и вода становится солёной.",
    },
    {
      text: "Капля воды на солнце медленно…",
      answers: ["высыхает", "становится сахаром", "превращается в камень", "превращается в соль"],
      correct: 0,
      why: "На солнце вода высыхает: она превращается в невидимый пар.",
    },
  ];

  const PRAISE = [
    "Пока сложно",
    "Ты начал разбираться",
    "Уже кое-что получается",
    "Хороший результат",
    "Почти всё верно",
    "Отлично!",
  ];

  const app = document.getElementById("app");
  let state = load();
  let view = "home";
  let feedbackTimer = 0;
  let tickTimer = 0;
  let audioCtx = null;

  app.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "open-test") openTest();
    if (button.dataset.action === "results") showResults();
    if (button.dataset.action === "home") goHome();
    if (button.dataset.action === "pick") choose(Number(button.dataset.index));
  });

  document.addEventListener("keydown", (event) => {
    if (view !== "quiz" || !state || state.status !== "playing") return;
    if (state.picks[state.current] != null) return;
    const map = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3 };
    if (map[event.code] == null) return;
    event.preventDefault();
    choose(map[event.code]);
  });

  resume();
  render();

  function resume() {
    if (!state || state.status !== "playing") return;
    if (Date.now() - state.startedAt >= DURATION_MS) return;
    const next = state.picks.findIndex((pick) => pick == null);
    if (next === -1) {
      state.status = "done";
      state.finishedReason = "complete";
      save();
      return;
    }
    if (state.current !== next) {
      state.current = next;
      save();
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.questions) || data.questions.length !== 5) return null;
      return data;
    } catch (error) {
      return null;
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function openTest() {
    if (state && state.status === "playing") {
      view = "quiz";
      render();
      return;
    }
    startAttempt();
  }

  function startAttempt() {
    state = {
      status: "playing",
      startedAt: Date.now(),
      current: 0,
      picks: [null, null, null, null, null],
      questions: BANK.map(shuffleQuestion),
      finishedReason: null,
    };
    save();
    view = "quiz";
    render();
  }

  function showResults() {
    if (!state || state.status !== "done") return;
    view = "results";
    render();
  }

  function goHome() {
    view = "home";
    window.clearTimeout(feedbackTimer);
    if (state && state.status === "playing") {
      if (remaining() <= 0) {
        finish("timeout");
        return;
      }
      if (state.picks[state.current] != null) {
        if (state.current >= state.questions.length - 1) {
          finish("complete");
          return;
        }
        state.current += 1;
        save();
      }
    }
    render();
  }

  function shuffleQuestion(question) {
    const items = question.answers.map((text, index) => ({
      text: text,
      correct: index === question.correct,
    }));
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const swap = items[i];
      items[i] = items[j];
      items[j] = swap;
    }
    return {
      text: question.text,
      answers: items.map((item) => item.text),
      correct: items.findIndex((item) => item.correct),
      why: question.why,
    };
  }

  function remaining() {
    if (!state) return DURATION_MS;
    return Math.max(0, DURATION_MS - (Date.now() - state.startedAt));
  }

  function format(ms) {
    const total = Math.ceil(ms / 1000);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return minutes + ":" + String(seconds).padStart(2, "0");
  }

  function choose(index) {
    if (!state || state.status !== "playing") return;
    if (state.picks[state.current] != null) return;
    if (index < 0 || index > 3) return;
    if (remaining() <= 0) {
      finish("timeout");
      return;
    }

    state.picks[state.current] = index;
    save();
    const correct = index === state.questions[state.current].correct;
    tone(correct ? 660 : 196, correct ? 0.16 : 0.22);
    render();

    const at = state.current;
    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      if (!state || state.status !== "playing") return;
      if (remaining() <= 0) {
        finish("timeout");
        return;
      }
      if (at >= state.questions.length - 1) {
        finish("complete");
        return;
      }
      state.current = at + 1;
      save();
      render();
    }, FEEDBACK_MS);
  }

  function finish(reason) {
    if (!state || state.status !== "playing") return;
    state.status = "done";
    state.finishedReason = reason;
    save();
    window.clearTimeout(feedbackTimer);
    if (view !== "home") view = "results";
    render();
  }

  function ensureTick() {
    if (tickTimer) return;
    tickTimer = window.setInterval(() => {
      if (!state || state.status !== "playing") return;
      const left = remaining();
      const node = document.getElementById("timer");
      if (node) {
        node.textContent = format(left);
        node.classList.toggle("danger", left <= 20000 && left > 0);
      }
      if (left <= 0) finish("timeout");
    }, 200);
  }

  function scoreOf(data) {
    return data.questions.reduce((sum, question, index) => {
      return sum + (data.picks[index] === question.correct ? 1 : 0);
    }, 0);
  }

  function render() {
    if (state && state.status === "playing" && remaining() <= 0) {
      finish("timeout");
      return;
    }
    if (view === "home" || !state) {
      view = "home";
      app.innerHTML = renderHome();
      if (state && state.status === "playing") ensureTick();
      return;
    }
    if (state.status === "done" || view === "results") {
      view = "results";
      app.innerHTML = renderResults();
      return;
    }
    app.innerHTML = renderQuiz();
    ensureTick();
  }

  function renderHome() {
    let status = "Ещё не начат";
    let action = "Начать";
    let timer = "";
    let extra = "";
    if (state && state.status === "playing") {
      status = "Попытка идёт. Таймер не останавливается.";
      action = "Продолжить";
      timer = '<div id="timer" class="timer' + (remaining() <= 20000 ? " danger" : "") + '">' + format(remaining()) + "</div>";
    } else if (state && state.status === "done") {
      status = "Последний результат: " + scoreOf(state) + " из 5. Тест можно пройти снова.";
      action = "Пройти ещё раз";
      extra = '<button class="ghost" type="button" data-action="results">Смотреть результат</button>';
    }

    return (
      '<section class="screen home">' +
      '<header class="home-head">' +
      brandMark() +
      "<h1>Капля</h1>" +
      '<p class="lede">Выбери тест</p>' +
      "</header>" +
      '<div class="test-grid">' +
      '<article class="test-card">' +
      '<p class="test-kicker">Химия · 2 класс</p>' +
      "<h2>Вода и её превращения</h2>" +
      '<p class="test-text">Простой тест про лёд, пар, сахар и соль.</p>' +
      '<ul class="rules"><li>5 вопросов</li><li>2 минуты</li><li>можно пройти снова</li></ul>' +
      '<p class="test-status">' + status + "</p>" +
      timer +
      '<div class="test-actions">' +
      '<button class="primary" type="button" data-action="open-test">' + action + "</button>" +
      extra +
      "</div>" +
      "</article></div></section>"
    );
  }

  function renderQuiz() {
    const question = state.questions[state.current];
    const pick = state.picks[state.current];
    const locked = pick != null;
    const left = remaining();
    const feedback = locked
      ? '<p class="feedback ' + (pick === question.correct ? "good" : "bad") + '">' +
        (pick === question.correct ? "Верно!" : "Неверно. Правильный ответ подсвечен.") +
        "</p>"
      : "";

    const buttons = question.answers.map((text, index) => {
      let cls = "answer tone-" + index;
      if (locked) {
        if (index === question.correct) cls += " is-correct";
        else if (index === pick) cls += " is-wrong";
        else cls += " is-dim";
      }
      return (
        '<button class="' + cls + '" type="button" data-action="pick" data-index="' + index + '"' +
        (locked ? " disabled" : "") + ">" +
        '<span class="shape shape-' + index + '" aria-hidden="true"></span>' +
        '<span class="answer-text">' + esc(text) + "</span></button>"
      );
    }).join("");

    const dots = state.picks.map((pick, index) => {
      const cls = "dot" + (index === state.current ? " now" : "") + (pick != null ? " filled" : "");
      return '<span class="' + cls + '"></span>';
    }).join("");

    return (
      '<section class="screen quiz">' +
      '<header class="top">' +
      '<button class="ghost" type="button" data-action="home">На главную</button>' +
      '<div class="progress">Вопрос ' + (state.current + 1) + " из 5</div>" +
      '<div id="timer" class="timer' + (left <= 20000 ? " danger" : "") + '" aria-live="polite">' + format(left) + "</div>" +
      "</header>" +
      '<div class="dots" aria-hidden="true">' + dots + "</div>" +
      '<article class="question-card"><h2>' + esc(question.text) + "</h2>" + feedback + "</article>" +
      '<div class="answers">' + buttons + "</div>" +
      "</section>"
    );
  }

  function renderResults() {
    const score = scoreOf(state);
    const used = Math.min(DURATION_MS, Date.now() - state.startedAt);
    const reason = state.finishedReason === "timeout"
      ? "Время вышло. Прошло " + format(DURATION_MS) + "."
      : "Ты ответил на все вопросы за " + format(used) + ".";

    const items = state.questions.map((question, index) => {
      const pick = state.picks[index];
      const ok = pick === question.correct;
      const yours = pick == null ? "ты не успел ответить" : question.answers[pick];
      return (
        '<li class="' + (ok ? "ok" : "miss") + '">' +
        '<p class="q">' + (index + 1) + ". " + esc(question.text) + "</p>" +
        '<p class="meta">Твой ответ: ' + esc(yours) + "</p>" +
        (ok ? "" : '<p class="meta">Правильно: ' + esc(question.answers[question.correct]) + "</p>") +
        '<p class="why">' + esc(question.why) + "</p></li>"
      );
    }).join("");

    return (
      '<section class="screen results">' +
      '<div class="score-ring" style="--p:' + (score / 5) + '"><span>' + score + "/5</span></div>" +
      "<h2>" + PRAISE[score] + "</h2>" +
      '<p class="reason">' + reason + "</p>" +
      '<ol class="review">' + items + "</ol>" +
      '<div class="results-actions">' +
      '<button class="primary" type="button" data-action="open-test">Пройти ещё раз</button>' +
      '<button class="ghost" type="button" data-action="home">На главную</button>' +
      "</div>" +
      "</section>"
    );
  }

  function brandMark() {
    return (
      '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true">' +
      '<path fill="#7ad7ff" d="M32 4C32 4 10 30 10 43a22 22 0 0 0 44 0C54 30 32 4 32 4z"/>' +
      '<path fill="#fff" opacity=".65" d="M24 36c2-8 8-14 12-18 1 6-1 12-4 18-4 2-8 2-8 0z"/>' +
      "</svg>"
    );
  }

  function esc(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function tone(freq, duration) {
    try {
      audioCtx = audioCtx || new AudioContext();
      const oscillator = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = freq;
      gain.gain.value = 0.06;
      oscillator.connect(gain);
      gain.connect(audioCtx.destination);
      oscillator.start();
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (error) {
      /* sound is optional */
    }
  }
})();
