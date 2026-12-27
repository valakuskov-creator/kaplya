(function () {
  const STORE_KEY = "kaplya-tests-v2";
  const LEGACY_KEY = "kaplya-chem-grade2-v1";
  const FEEDBACK_MS = 1100;

  const TESTS = {
    water: {
      id: "water",
      title: "Вода и её превращения",
      kicker: "Химия · 2 класс",
      text: "Простой тест про лёд, пар, сахар и соль.",
      durationMs: 2 * 60 * 1000,
      lesson: false,
      bank: [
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
      ],
    },
    aluminum: {
      id: "aluminum",
      title: "Алюминий",
      kicker: "Химия · 2 класс",
      text: "Сначала короткий урок, потом тест про знак, свойства и фольгу.",
      durationMs: 4 * 60 * 1000,
      lesson: true,
      video: "media/alyuminiy.mp4?v=samolet",
      bank: [
        {
          text: "Какой знак у алюминия?",
          answers: ["Al", "Au", "Fe", "Ag"],
          correct: 0,
          why: "Знак алюминия — Al. Au — это знак золота.",
        },
        {
          text: "Какой номер у алюминия?",
          answers: ["13", "1", "8", "26"],
          correct: 0,
          why: "Номер алюминия — 13.",
        },
        {
          text: "Алюминий — это…",
          answers: ["металл", "неметалл", "вода", "бумага"],
          correct: 0,
          why: "Алюминий — металл.",
        },
        {
          text: "Какого цвета алюминий?",
          answers: ["серебристый", "красный", "зелёный", "чёрный"],
          correct: 0,
          why: "Алюминий серебристый и блестит.",
        },
        {
          text: "Алюминий…",
          answers: ["лёгкий", "очень тяжёлый", "рассыпается", "всегда жидкий"],
          correct: 0,
          why: "Алюминий лёгкий. Кусок такого же размера весит меньше железа.",
        },
        {
          text: "Притягивает ли магнит алюминиевую фольгу?",
          answers: ["нет", "да", "только мокрую", "только горячую"],
          correct: 0,
          why: "Магнит не притягивает алюминиевую фольгу.",
        },
        {
          text: "Какая форма из фольги лучше удержит груз?",
          answers: ["лодочка", "комочек", "лист бумаги", "кусок сахара"],
          correct: 0,
          why: "Лодочка из фольги лучше держит груз, чем комочек.",
        },
        {
          text: "Что верно про алюминий?",
          answers: ["его можно переработать", "фольга — это бумага", "знак алюминия — Au", "алюминий красный"],
          correct: 0,
          why: "Алюминий можно переработать: из старых банок делают новые вещи.",
        },
      ],
    },
    milk: {
      id: "milk",
      title: "Молоко",
      kicker: "Химия · 5–6 класс",
      text: "Сначала видео, потом тест про состав молока, белки, сахар и кислоту.",
      durationMs: 5 * 60 * 1000,
      lesson: true,
      video: "media/moloko.mp4?v=1",
      bank: [
        {
          text: "Молоко — это…",
          answers: ["смесь веществ", "чистое вещество", "только вода", "только жир"],
          correct: 0,
          why: "Молоко — смесь: в нём есть вода, белки, жиры, лактоза, минералы и витамины.",
        },
        {
          text: "Чего в молоке больше всего?",
          answers: ["воды", "жира", "лактозы", "белков"],
          correct: 0,
          why: "Больше всего в молоке воды.",
        },
        {
          text: "Казеин — это…",
          answers: ["основной белок молока", "молочный сахар", "фермент", "молочный жир"],
          correct: 0,
          why: "Казеин — основной белок молока.",
        },
        {
          text: "Лактоза — это…",
          answers: ["молочный сахар", "основной белок молока", "фермент", "капелька жира"],
          correct: 0,
          why: "Лактоза — природный молочный сахар. Это углевод.",
        },
        {
          text: "Что делает лактаза?",
          answers: ["расщепляет лактозу", "делает молоко белым", "превращает молоко в воду", "это другое название жира"],
          correct: 0,
          why: "Лактаза — фермент, который расщепляет лактозу на глюкозу и галактозу.",
        },
        {
          text: "Почему молоко белое?",
          answers: ["свет рассеивается на капельках жира и частицах белка", "в молоко добавили белую краску", "молоко всегда замёрзшее", "в молоке совсем нет воды"],
          correct: 0,
          why: "Молоко белое, потому что свет рассеивается на капельках жира и частицах белка.",
        },
        {
          text: "Что будет, если в молоко добавить кислоту, например уксус?",
          answers: ["появятся хлопья", "молоко станет синим", "молоко превратится в воду", "ничего не изменится"],
          correct: 0,
          why: "Кислота вызывает свёртывание казеина, и появляются хлопья.",
        },
        {
          text: "Лактоза — это…",
          answers: ["углевод", "белок", "жир", "металл"],
          correct: 0,
          why: "Лактоза — углевод, молочный сахар.",
        },
        {
          text: "Чем белее молоко, тем точно больше в нём жира. Это…",
          answers: ["неверно", "верно", "верно только для воды", "верно только ночью"],
          correct: 0,
          why: "Белизна молока не доказывает точный процент жира.",
        },
        {
          text: "В 100 г молока 3,0 г белков. Сколько белков в 200 г?",
          answers: ["6,0 г", "3,0 г", "1,5 г", "9,0 г"],
          correct: 0,
          why: "В 200 г молока вдвое больше белков: 3,0 × 2 = 6,0 г.",
        },
      ],
    },
  };

  const app = document.getElementById("app");
  let store = load();
  let view = "home";
  let activeId = null;
  let feedbackTimer = 0;
  let tickTimer = 0;
  let audioCtx = null;

  app.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const id = button.dataset.test;
    if (button.dataset.action === "open-test") openTest(id);
    if (button.dataset.action === "results") showResults(id);
    if (button.dataset.action === "home") goHome();
    if (button.dataset.action === "pick") choose(Number(button.dataset.index));
    if (button.dataset.action === "start-lesson-test") startLessonTest();
    if (button.dataset.action === "replay-lesson") openLesson(id);
  });

  document.addEventListener("keydown", (event) => {
    if (view !== "quiz") return;
    const attempt = currentAttempt();
    if (!attempt || attempt.status !== "playing") return;
    if (attempt.picks[attempt.current] != null) return;
    const map = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3 };
    if (map[event.code] == null) return;
    event.preventDefault();
    choose(map[event.code]);
  });

  resumeAll();
  render();

  function currentAttempt() {
    return activeId ? store.attempts[activeId] : null;
  }

  function currentTest() {
    return activeId ? TESTS[activeId] : null;
  }

  function resumeAll() {
    Object.keys(TESTS).forEach((id) => resumeAttempt(id));
  }

  function resumeAttempt(id) {
    const attempt = store.attempts[id];
    if (!attempt || attempt.status !== "playing") return;
    if (Date.now() - attempt.startedAt >= TESTS[id].durationMs) return;
    const next = attempt.picks.findIndex((pick) => pick == null);
    if (next === -1) {
      attempt.status = "done";
      attempt.finishedReason = "complete";
      save();
      return;
    }
    if (attempt.current !== next) {
      attempt.current = next;
      save();
    }
  }

  function load() {
    const empty = {
      attempts: { water: null, aluminum: null, milk: null },
      watched: { aluminum: false, milk: false },
      aluminumVideo: "samolet",
    };
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && data.attempts) {
          return {
            attempts: {
              water: validAttempt(data.attempts.water, "water"),
              aluminum: validAttempt(data.attempts.aluminum, "aluminum"),
              milk: validAttempt(data.attempts.milk, "milk"),
            },
            watched: {
              aluminum: Boolean((data.watched && data.watched.aluminum) || (data.aluminumWatched && (!data.aluminumVideo || data.aluminumVideo === "samolet"))),
              milk: Boolean(data.watched && data.watched.milk),
            },
            aluminumVideo: "samolet",
          };
        }
      }
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        const old = JSON.parse(legacy);
        empty.attempts.water = validAttempt(old, "water");
      }
      return empty;
    } catch (error) {
      return empty;
    }
  }

  function validAttempt(data, id) {
    if (!data || !Array.isArray(data.questions) || data.questions.length !== TESTS[id].bank.length) return null;
    if (!Array.isArray(data.picks) || data.picks.length !== data.questions.length) return null;
    return data;
  }

  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }

  function openTest(id) {
    if (!TESTS[id]) return;
    activeId = id;
    const attempt = store.attempts[id];
    if (attempt && attempt.status === "playing") {
      view = "quiz";
      render();
      return;
    }
    if (TESTS[id].lesson && !store.watched[id]) {
      openLesson(id);
      return;
    }
    startAttempt(id);
  }

  function openLesson(id) {
    if (!TESTS[id] || !TESTS[id].lesson) return;
    activeId = id;
    view = "lesson";
    render();
  }

  function startLessonTest() {
    if (!activeId || !store.watched[activeId]) return;
    startAttempt(activeId);
  }

  function startAttempt(id) {
    const test = TESTS[id];
    activeId = id;
    store.attempts[id] = {
      status: "playing",
      startedAt: Date.now(),
      current: 0,
      picks: test.bank.map(() => null),
      questions: test.bank.map(shuffleQuestion),
      finishedReason: null,
    };
    save();
    view = "quiz";
    render();
  }

  function showResults(id) {
    const attempt = store.attempts[id];
    if (!attempt || attempt.status !== "done") return;
    activeId = id;
    view = "results";
    render();
  }

  function goHome() {
    const attempt = currentAttempt();
    const test = currentTest();
    view = "home";
    window.clearTimeout(feedbackTimer);
    if (attempt && test && attempt.status === "playing") {
      if (remaining(attempt, test) <= 0) {
        finish(activeId, "timeout");
        return;
      }
      if (attempt.picks[attempt.current] != null) {
        if (attempt.current >= attempt.questions.length - 1) {
          finish(activeId, "complete");
          return;
        }
        attempt.current += 1;
        save();
      }
    }
    activeId = null;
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

  function remaining(attempt, test) {
    if (!attempt || !test) return 0;
    return Math.max(0, test.durationMs - (Date.now() - attempt.startedAt));
  }

  function format(ms) {
    const total = Math.ceil(ms / 1000);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return minutes + ":" + String(seconds).padStart(2, "0");
  }

  function choose(index) {
    const attempt = currentAttempt();
    const test = currentTest();
    if (!attempt || !test || attempt.status !== "playing") return;
    if (attempt.picks[attempt.current] != null) return;
    if (index < 0 || index > 3) return;
    if (remaining(attempt, test) <= 0) {
      finish(activeId, "timeout");
      return;
    }

    attempt.picks[attempt.current] = index;
    save();
    const correct = index === attempt.questions[attempt.current].correct;
    tone(correct ? 660 : 196, correct ? 0.16 : 0.22);
    render();

    const at = attempt.current;
    const id = activeId;
    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      const live = store.attempts[id];
      if (!live || live.status !== "playing") return;
      if (remaining(live, TESTS[id]) <= 0) {
        finish(id, "timeout");
        return;
      }
      if (at >= live.questions.length - 1) {
        finish(id, "complete");
        return;
      }
      live.current = at + 1;
      save();
      if (activeId === id && view === "quiz") render();
    }, FEEDBACK_MS);
  }

  function finish(id, reason) {
    const attempt = store.attempts[id];
    if (!attempt || attempt.status !== "playing") return;
    attempt.status = "done";
    attempt.finishedReason = reason;
    save();
    window.clearTimeout(feedbackTimer);
    if (activeId === id && view !== "home") view = "results";
    render();
  }

  function playingIds() {
    return Object.keys(TESTS).filter((id) => store.attempts[id] && store.attempts[id].status === "playing");
  }

  function ensureTick() {
    if (tickTimer) return;
    tickTimer = window.setInterval(() => {
      playingIds().forEach((id) => {
        const attempt = store.attempts[id];
        const left = remaining(attempt, TESTS[id]);
        const node = document.getElementById("timer-" + id);
        if (node) {
          node.textContent = format(left);
          node.classList.toggle("danger", left <= 20000 && left > 0);
        }
        if (left <= 0) finish(id, "timeout");
      });
    }, 200);
  }

  function scoreOf(attempt) {
    return attempt.questions.reduce((sum, question, index) => {
      return sum + (attempt.picks[index] === question.correct ? 1 : 0);
    }, 0);
  }

  function praise(score, total) {
    if (score === total) return "Отлично!";
    if (score === 0) return "Пока сложно";
    const part = score / total;
    if (part < 0.4) return "Ты начал разбираться";
    if (part < 0.6) return "Уже кое-что получается";
    if (part < 0.85) return "Хороший результат";
    return "Почти всё верно";
  }

  function render() {
    const expired = playingIds().find((id) => remaining(store.attempts[id], TESTS[id]) <= 0);
    if (expired) {
      finish(expired, "timeout");
      return;
    }
    if (view === "lesson") {
      app.innerHTML = renderLesson();
      bindLesson();
      if (playingIds().length) ensureTick();
      return;
    }
    if (view === "home") {
      app.innerHTML = renderHome();
      if (playingIds().length) ensureTick();
      return;
    }
    const attempt = currentAttempt();
    if (!attempt) {
      view = "home";
      app.innerHTML = renderHome();
      return;
    }
    if (attempt.status === "done" || view === "results") {
      view = "results";
      app.innerHTML = renderResults();
      return;
    }
    app.innerHTML = renderQuiz();
    ensureTick();
  }

  function renderHome() {
    const cards = Object.keys(TESTS).map((id) => renderCard(TESTS[id])).join("");
    return (
      '<section class="screen home">' +
      '<header class="home-head">' +
      "<h1>Выбери тест</h1>" +
      "</header>" +
      '<div class="test-grid">' + cards + "</div></section>"
    );
  }

  function renderCard(test) {
    const attempt = store.attempts[test.id];
    const total = test.bank.length;
    let status = "Ещё не начат";
    let action = test.lesson && !store.watched[test.id] ? "Смотреть урок" : "Начать";
    let timer = "";
    let extra = "";
    if (attempt && attempt.status === "playing") {
      status = "Попытка идёт. Таймер не останавливается.";
      action = "Продолжить";
      const left = remaining(attempt, test);
      timer = '<div id="timer-' + test.id + '" class="timer' + (left <= 20000 ? " danger" : "") + '">' + format(left) + "</div>";
    } else if (attempt && attempt.status === "done") {
      status = "Последний результат: " + scoreOf(attempt) + " из " + total + ". Тест можно пройти снова.";
      action = "Пройти ещё раз";
      extra = '<button class="ghost" type="button" data-action="results" data-test="' + test.id + '">Смотреть результат</button>';
    }
    if (test.lesson && store.watched[test.id] && !(attempt && attempt.status === "playing")) {
      extra += '<button class="ghost" type="button" data-action="replay-lesson" data-test="' + test.id + '">Смотреть урок ещё раз</button>';
    }

    return (
      '<article class="test-card">' +
      '<p class="test-kicker">' + esc(test.kicker) + "</p>" +
      "<h2>" + esc(test.title) + "</h2>" +
      '<p class="test-text">' + esc(test.text) + "</p>" +
      '<ul class="rules"><li>' + total + " вопросов</li><li>" + minutesLabel(test.durationMs) + "</li><li>можно пройти снова</li></ul>" +
      '<p class="test-status">' + status + "</p>" +
      timer +
      '<div class="test-actions">' +
      '<button class="primary" type="button" data-action="open-test" data-test="' + test.id + '">' + action + "</button>" +
      extra +
      "</div>" +
      "</article>"
    );
  }

  function minutesLabel(ms) {
    const minutes = Math.round(ms / 60000);
    if (minutes === 1) return "1 минута";
    if (minutes >= 2 && minutes <= 4) return minutes + " минуты";
    return minutes + " минут";
  }

  function renderLesson() {
    const test = currentTest();
    const ready = Boolean(test && store.watched[test.id]);
    return (
      '<section class="screen lesson">' +
      '<header class="top">' +
      '<button class="ghost" type="button" data-action="home">На главную</button>' +
      '<div class="progress">Урок · ' + esc(test.title) + "</div>" +
      "<span></span>" +
      "</header>" +
      '<article class="lesson-card">' +
      "<h2>Сначала посмотри урок</h2>" +
      '<p class="lesson-text">Досмотри видео до конца. После этого появится кнопка «Приступить к тесту».</p>' +
      '<video id="lesson-video" class="lesson-video" controls playsinline preload="metadata" src="' + esc(test.video) + '"></video>' +
      '<p id="lesson-hint" class="lesson-hint">' +
      (ready ? "Видео уже просмотрено. Можно начинать тест." : "Кнопка появится, когда видео закончится.") +
      "</p>" +
      '<p id="lesson-error" class="lesson-error" hidden>Видео не загрузилось. Обнови страницу и попробуй ещё раз.</p>' +
      '<button id="start-after-lesson" class="primary" type="button" data-action="start-lesson-test"' +
      (ready ? "" : " hidden") + ">Приступить к тесту</button>" +
      "</article></section>"
    );
  }

  function bindLesson() {
    const video = document.getElementById("lesson-video");
    const start = document.getElementById("start-after-lesson");
    const hint = document.getElementById("lesson-hint");
    const error = document.getElementById("lesson-error");
    if (!video) return;

    const unlock = () => {
      if (activeId && !store.watched[activeId]) {
        store.watched[activeId] = true;
        save();
      }
      if (start) start.hidden = false;
      if (hint) hint.textContent = "Видео просмотрено. Можно начинать тест.";
    };

    video.addEventListener("ended", unlock);
    video.addEventListener("timeupdate", () => {
      if (video.duration && video.currentTime >= video.duration - 0.4) unlock();
    });
    video.addEventListener("error", () => {
      if (error) error.hidden = false;
    });
  }

  function renderQuiz() {
    const attempt = currentAttempt();
    const test = currentTest();
    const question = attempt.questions[attempt.current];
    const pick = attempt.picks[attempt.current];
    const locked = pick != null;
    const left = remaining(attempt, test);
    const total = attempt.questions.length;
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

    const dots = attempt.picks.map((item, index) => {
      const cls = "dot" + (index === attempt.current ? " now" : "") + (item != null ? " filled" : "");
      return '<span class="' + cls + '"></span>';
    }).join("");

    return (
      '<section class="screen quiz">' +
      '<header class="top">' +
      '<button class="ghost" type="button" data-action="home">На главную</button>' +
      '<div class="progress">Вопрос ' + (attempt.current + 1) + " из " + total + "</div>" +
      '<div id="timer-' + test.id + '" class="timer' + (left <= 20000 ? " danger" : "") + '" aria-live="polite">' + format(left) + "</div>" +
      "</header>" +
      '<div class="dots" aria-hidden="true">' + dots + "</div>" +
      '<article class="question-card"><h2>' + esc(question.text) + "</h2>" + feedback + "</article>" +
      '<div class="answers">' + buttons + "</div>" +
      "</section>"
    );
  }

  function renderResults() {
    const attempt = currentAttempt();
    const test = currentTest();
    const score = scoreOf(attempt);
    const total = attempt.questions.length;
    const used = Math.min(test.durationMs, Date.now() - attempt.startedAt);
    const reason = attempt.finishedReason === "timeout"
      ? "Время вышло. Прошло " + format(test.durationMs) + "."
      : "Ты ответил на все вопросы за " + format(used) + ".";

    const items = attempt.questions.map((question, index) => {
      const pick = attempt.picks[index];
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
      '<div class="score-ring" style="--p:' + (score / total) + '"><span>' + score + "/" + total + "</span></div>" +
      "<h2>" + praise(score, total) + "</h2>" +
      '<p class="reason">' + reason + "</p>" +
      '<ol class="review">' + items + "</ol>" +
      '<div class="results-actions">' +
      '<button class="primary" type="button" data-action="open-test" data-test="' + test.id + '">Пройти ещё раз</button>' +
      '<button class="ghost" type="button" data-action="home">На главную</button>' +
      "</div>" +
      "</section>"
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
