const calls = [
  {
    id: "c01", time: "Сегодня, 18:42", caller: "Номер скрыт · 214", reason: "Заказ доставки", duration: "2:14",
    status: "Нужна проверка", statusType: "review", filter: "review", date: "today",
    order: "2 пиццы · доставка", handoff: false,
    transcript: [
      ["caller", "Клиент", "Добрый вечер, вы ещё принимаете заказ?"],
      ["agent", "Оператор", "Да, доставка сегодня до 23:00. Что хотите заказать?"],
      ["caller", "Клиент", "Две пиццы: маргарита и грибная. Доставка на Вишнёвую, 8."],
      ["agent", "Оператор", "Записала две пиццы и адрес Вишнёвая, 8. Всё верно?"],
      ["caller", "Клиент", "Да, спасибо."],
      ["agent", "Оператор", "Записала детали и передам их менеджеру для проверки."]
    ]
  },
  {
    id: "c02", time: "Сегодня, 17:16", caller: "Номер скрыт · 903", reason: "Вопрос о доставке", duration: "1:08",
    status: "Передан менеджеру", statusType: "handed", filter: "handed", date: "today",
    order: "Уточнить зону доставки", handoff: true,
    transcript: [
      ["caller", "Клиент", "Вы доставляете в Советский район?"],
      ["agent", "Оператор", "Я не хочу назвать неверную зону. Передам адрес менеджеру, он проверит доставку."],
      ["caller", "Клиент", "Хорошо, перезвоните, пожалуйста."]
    ]
  },
  {
    id: "c03", time: "Сегодня, 15:53", caller: "Номер скрыт · 671", reason: "График работы", duration: "0:42",
    status: "Ответ получен", statusType: "handed", filter: "handed", date: "today",
    order: "Вопрос закрыт", handoff: true,
    transcript: [
      ["caller", "Клиент", "Вы работаете в воскресенье?"],
      ["agent", "Оператор", "Да, по воскресеньям принимаем заказы до 22:00."]
    ]
  },
  {
    id: "c04", time: "Пт, 20:57", caller: "Номер скрыт · 044", reason: "Заказ, линия занята", duration: "2:31",
    status: "Передан менеджеру", statusType: "handed", filter: "handed", date: "week",
    order: "Пицца · напиток", handoff: true,
    transcript: [
      ["caller", "Клиент", "Можно заказать пиццу на самовывоз?"],
      ["agent", "Оператор", "Конечно. Какую пиццу приготовить?"],
      ["caller", "Клиент", "Маргариту. Заберу сам."]
    ]
  },
  {
    id: "c05", time: "Пт, 19:34", caller: "Номер скрыт · 562", reason: "Вопрос по оплате", duration: "0:56",
    status: "Нужна проверка", statusType: "review", filter: "review", date: "week",
    order: "Уточнить способ оплаты", handoff: false,
    transcript: [
      ["caller", "Клиент", "Можно оплатить картой курьеру?"],
      ["agent", "Оператор", "Уточню способ оплаты для вашего адреса и передам вопрос менеджеру."]
    ]
  },
  {
    id: "c06", time: "Чт, 21:12", caller: "Номер скрыт · 138", reason: "Заказ после смены", duration: "2:07",
    status: "Передан менеджеру", statusType: "handed", filter: "handed", date: "week",
    order: "Ужин · доставка", handoff: true,
    transcript: [
      ["caller", "Клиент", "Успею заказать до закрытия?"],
      ["agent", "Оператор", "Да, я запишу заказ и попрошу менеджера подтвердить детали."]
    ]
  },
  {
    id: "c07", time: "Чт, 18:29", caller: "Номер скрыт · 720", reason: "Не удалось уточнить адрес", duration: "0:37",
    status: "Нужна проверка", statusType: "review", filter: "review", date: "week",
    order: "Нужен обратный звонок", handoff: false,
    transcript: [
      ["caller", "Клиент", "Я на улице, адрес сейчас продиктую."],
      ["agent", "Оператор", "Связь прерывается. Передам менеджеру просьбу перезвонить."]
    ]
  },
  {
    id: "c08", time: "Ср, 19:05", caller: "Номер скрыт · 391", reason: "Вопрос о меню", duration: "0:51",
    status: "Ответ получен", statusType: "handed", filter: "handed", date: "week",
    order: "Состав пиццы", handoff: true,
    transcript: [
      ["caller", "Клиент", "В грибной пицце есть лук?"],
      ["agent", "Оператор", "Состав нужно уточнить по меню. Передам вопрос сотруднику."]
    ]
  }
];

const weeklyCalls = [
  { day: "Сб", answered: 9, missed: 3 },
  { day: "Вс", answered: 11, missed: 2 },
  { day: "Пн", answered: 9, missed: 4 },
  { day: "Вт", answered: 13, missed: 2 },
  { day: "Ср", answered: 14, missed: 3 },
  { day: "Чт", answered: 16, missed: 4 },
  { day: "Пт", answered: 10, missed: 5 }
];

const state = {
  activeView: "overview",
  selectedCallId: "c01",
  callFilter: "all",
  lineEnabled: false,
  demoActive: false,
  demoCompleted: false,
  demoAwaitingCustomer: false,
  demoVoiceMode: false,
  demoStep: 0,
  demoOrder: "",
  demoRecognition: null,
  demoSpeechToken: 0,
  toastTimer: null
};

const DEMO_GREETING = "Здравствуйте! Вы позвонили в пиццерию «Тесто». Что будем заказывать?";

const pageNames = {
  overview: "Сводка",
  calls: "Звонки",
  answers: "Ответы оператора",
  line: "Настройки линии"
};

function icon(name, small) {
  return '<svg class="icon' + (small ? ' icon-small' : '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}

function getCall(id) {
  return calls.find((call) => call.id === id);
}

function renderChart() {
  const chart = document.querySelector("#weekly-chart");
  if (!chart) return;
  const max = Math.max.apply(null, weeklyCalls.map((item) => item.answered + item.missed));
  const total = weeklyCalls.reduce((sum, item) => sum + item.answered + item.missed, 0);
  chart.setAttribute("aria-label", "За неделю: " + total + " входящих звонков, из них 23 без ответа.");
  chart.innerHTML = weeklyCalls.map((item, i) => {
    const answered = ((item.answered / max) * 100).toFixed(2);
    const missed = ((item.missed / max) * 100).toFixed(2);
    const dayTotal = item.answered + item.missed;
    return '<div class="chart-column" style="--bar-i:' + i + '" title="' + item.day + ": " + dayTotal + " звонков, " + item.missed + ' без ответа">' +
      '<div class="chart-bar-track" aria-hidden="true">' +
      '<span class="chart-bar-answered" style="height:' + answered + '%"></span>' +
      '<span class="chart-bar-missed" style="height:' + missed + '%"></span>' +
      '</div><span class="chart-day">' + item.day + '</span></div>';
  }).join("");
}

function statusMarkup(call) {
  const tone = call.statusType === "review" ? " status-review" : call.statusType === "callback" ? " status-callback" : "";
  return '<span class="call-status' + tone + '"><i class="status-dot" aria-hidden="true"></i>' + call.status + '</span>';
}

function renderCallRows(target, list, isFull) {
  if (!target) return;
  if (!list.length) {
    target.innerHTML = '<div class="call-row-empty">Для этого фильтра пока нет звонков.</div>';
    return;
  }
  target.innerHTML = list.map((call) => {
    const selected = call.id === state.selectedCallId;
    return '<button class="call-row' + (selected ? ' is-selected' : '') + '" type="button" data-call-id="' + call.id + '" aria-pressed="' + selected + '">' +
      '<span class="call-person"><strong>' + call.caller + '</strong><span>' + call.time + '</span></span>' +
      '<span class="call-reason">' + call.reason + '<small>' + call.duration + '</small></span>' +
      statusMarkup(call) + '</button>';
  }).join("");
  target.classList.toggle("call-list-full", Boolean(isFull));
}

function renderTranscript(turns) {
  return turns.map((turn) => {
    const speaker = turn[0];
    const name = turn[1];
    const text = turn[2];
    const agent = speaker === "agent";
    return '<div class="transcript-turn' + (agent ? ' is-agent' : '') + '">' +
      '<span class="speaker-mark" aria-hidden="true">' + (agent ? 'Н' : 'К') + '</span>' +
      '<div class="turn-copy"><strong>' + name + '</strong><p>' + text + '</p></div></div>';
  }).join("");
}

function renderDetail(target, call) {
  if (!target) return;
  if (!call) {
    target.innerHTML = '<div class="detail-empty">' + icon("phone") + '<strong>Выберите звонок</strong><p>Здесь появится сценарий разговора и собранная оператором заявка.</p></div>';
    return;
  }
  let summary;
  if (call.statusType === "review") {
    summary = '<div class="order-summary"><span class="order-check">' + icon("clock") + '</span><div><strong>Нужна проверка менеджера</strong><p>' + call.order + '</p></div></div>';
  } else {
    summary = '<div class="order-summary"><span class="order-check">' + icon("check") + '</span><div><strong>' + call.order + '</strong><p>' + (call.status === "Ответ получен" ? "Вопрос закрыт в разговоре" : "Заявка передана команде") + '</p></div></div>';
  }
  const action = call.handoff
    ? '<button class="button button-secondary" type="button" disabled aria-disabled="true">Уже передано</button>'
    : '<button class="button button-primary" type="button" data-action="handoff" data-call-id="' + call.id + '">Передать менеджеру ' + icon("arrow", true) + '</button>';
  target.innerHTML = '<div class="detail-header">' +
    '<div class="detail-headline"><div class="detail-name"><h3>' + call.reason + '</h3><span>' + call.caller + '</span></div><span class="detail-time">' + call.time + '</span></div>' +
    '<div class="detail-meta">' + statusMarkup(call) + '<span class="detail-duration">' + icon("clock", true) + call.duration + '</span></div></div>' +
    '<div class="transcript" aria-label="Текст демо-разговора">' + renderTranscript(call.transcript) + '</div>' +
    summary + '<div class="detail-actions">' + action + '<button class="text-action" type="button" data-action="copy-summary" data-call-id="' + call.id + '">Скопировать заявку</button></div>';
}

function filteredCalls() {
  if (state.callFilter === "all") return calls;
  return calls.filter((call) => call.filter === state.callFilter);
}

function renderCalls() {
  renderCallRows(document.querySelector("#recent-call-list"), calls.slice(0, 4), false);
  renderCallRows(document.querySelector("#all-call-list"), filteredCalls(), true);
  const selected = getCall(state.selectedCallId);
  renderDetail(document.querySelector("#call-detail"), selected);
  renderDetail(document.querySelector("#all-call-detail"), selected);
}

function renderLineState() {
  const dot = document.querySelector("#line-status-dot");
  if (dot) {
    dot.classList.toggle("status-dot-green", state.lineEnabled);
    dot.classList.toggle("status-dot-muted", !state.lineEnabled);
  }
  const label = document.querySelector("#line-status-label");
  if (label) label.textContent = state.lineEnabled ? "Демо-режим включён" : "Не подключена";
  const lineButton = document.querySelector('[data-action="toggle-line"]');
  if (lineButton) {
    lineButton.setAttribute("aria-pressed", String(state.lineEnabled));
    lineButton.setAttribute("aria-label", state.lineEnabled ? "Выключить демонстрационный режим линии" : "Включить демонстрационный режим линии");
  }
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
// The blocks that glide in, in reading order, for every view.
const REVEAL_UNITS = [
  ":scope > .page-heading > div > *",
  ":scope > .page-heading > .button",
  ":scope > .overview-grid > *",
  ":scope > .calls-section",
  ":scope > .filter-row",
  ":scope > .calls-page-grid > *",
  ":scope > .knowledge-intro",
  ":scope > .knowledge-filters",
  ":scope > .knowledge-list",
  ":scope > .settings-grid > *",
].join(", ");

// Wrap each word of an element in a mask (.rw) + inner (.rw-i) so words can rise
// from behind their own clip — kinetic type. Done once per element.
function splitWords(el) {
  const tokens = el.textContent.split(/(\s+)/);
  el.textContent = "";
  el.classList.add("rw-wrap");
  let wi = 0;
  tokens.forEach((tok) => {
    if (tok === "") return;
    if (/^\s+$/.test(tok)) {
      el.appendChild(document.createTextNode(tok));
      return;
    }
    const mask = document.createElement("span");
    mask.className = "rw";
    const inner = document.createElement("span");
    inner.className = "rw-i";
    inner.textContent = tok;
    inner.style.setProperty("--rw-i", String(wi++));
    mask.appendChild(inner);
    el.appendChild(mask);
  });
}

function animateView(page) {
  if (!page || prefersReducedMotion.matches) return;
  page.querySelectorAll(REVEAL_UNITS).forEach((el, i) => {
    el.style.setProperty("--reveal-i", String(i));
    if (el.tagName === "H1") {
      if (!el.dataset.split) {
        splitWords(el);
        el.dataset.split = "1";
      }
      el.classList.add("reveal-head");
    } else {
      el.classList.add("reveal-unit");
    }
  });
  page.classList.remove("is-entering");
  void page.offsetWidth; // restart the whole sequence on every open
  page.classList.add("is-entering");
}

function setView(view) {
  if (!pageNames[view]) return;
  state.activeView = view;
  let activePage = null;
  document.querySelectorAll("[data-page]").forEach((page) => {
    const show = page.dataset.page === view;
    page.hidden = !show;
    if (show) activePage = page;
  });
  animateView(activePage);
  document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const heading = document.querySelector("#breadcrumb-current");
  if (heading) heading.textContent = pageNames[view];
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function openDemo() {
  const panel = document.querySelector("#demo-simulator");
  panel.hidden = false;
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  document.querySelector("#start-demo").focus({ preventScroll: true });
}

function stopDemoRecognition() {
  const recognition = state.demoRecognition;
  state.demoRecognition = null;
  if (!recognition) return;
  recognition.onstart = null;
  recognition.onresult = null;
  recognition.onerror = null;
  recognition.onend = null;
  try {
    recognition.abort();
  } catch (error) {
    // Recognition may already have stopped.
  }
}

function clearDemoRuntime() {
  state.demoActive = false;
  state.demoAwaitingCustomer = false;
  state.demoVoiceMode = false;
  state.demoSpeechToken += 1;
  stopDemoRecognition();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function setDemoStatus(label, variant) {
  const status = document.querySelector("#simulator-state");
  const dot = status.querySelector(".status-dot");
  status.querySelector("#simulator-status-copy").textContent = label;
  status.classList.toggle("is-active", variant === "active");
  status.classList.toggle("is-done", variant === "done");
  dot.className = "status-dot" + (variant === "done" ? " status-dot-green" : variant === "idle" ? " status-dot-muted" : "");
}

function setDemoVoiceNote(message) {
  document.querySelector("#simulator-voice-note").textContent = message;
}

function appendDemoTurn(kind, speaker, message) {
  const transcript = document.querySelector("#simulator-transcript");
  const element = document.createElement("div");
  element.className = "sim-turn" + (kind === "caller" ? " is-customer" : "");
  const who = document.createElement("strong");
  who.textContent = speaker;
  const words = document.createElement("p");
  words.textContent = message;
  element.append(who, words);
  transcript.append(element);
  transcript.scrollTop = transcript.scrollHeight;
}

function finishDemoSpeech(token) {
  if (token !== state.demoSpeechToken || !state.demoActive) return;
  const input = document.querySelector("#simulator-reply");
  if (state.demoCompleted) {
    state.demoAwaitingCustomer = false;
    input.disabled = true;
    document.querySelector("#simulator-order").hidden = false;
    document.querySelector("#send-sim-lead").hidden = false;
    setDemoStatus("Заявка собрана", "done");
    setDemoVoiceNote("Заявка остаётся демонстрационной. Передайте её менеджеру, чтобы завершить сценарий.");
    return;
  }
  state.demoAwaitingCustomer = true;
  input.disabled = false;
  if (state.demoVoiceMode) {
    startDemoListening();
  } else {
    setDemoStatus("Ваш ответ", "active");
    setDemoVoiceNote("Напишите ответ. В браузере с распознаванием речи можно начать новый голосовой тест.");
  }
}

function speakDemo(message) {
  appendDemoTurn("agent", "На линии", message);
  state.demoAwaitingCustomer = false;
  document.querySelector("#simulator-reply").disabled = true;
  setDemoStatus("Говорит оператор", "active");
  const token = ++state.demoSpeechToken;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    setDemoVoiceNote("Озвучивание недоступно в этом браузере. Продолжите диалог текстом.");
    finishDemoSpeech(token);
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(message);
  utterance.lang = "ru-RU";
  utterance.rate = 0.96;
  utterance.pitch = 1.02;
  utterance.volume = 1;
  const russianVoice = getPreferredRussianVoice();
  if (russianVoice) utterance.voice = russianVoice;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    finishDemoSpeech(token);
  };
  utterance.onend = finish;
  utterance.onerror = finish;
  try {
    window.speechSynthesis.speak(utterance);
  } catch (error) {
    finish();
  }
}

function getPreferredRussianVoice() {
  const voices = window.speechSynthesis.getVoices()
    .filter((voice) => /^ru(?:-|$)/i.test(voice.lang))
    .map((voice) => {
      const name = voice.name.toLowerCase();
      const quality = /natural|neural|premium|enhanced|online/.test(name) ? 4 : 0;
      const provider = /microsoft|google|apple/.test(name) ? 2 : 0;
      return { voice, score: quality + provider + (voice.default ? 1 : 0) };
    })
    .sort((first, second) => second.score - first.score);
  return voices.length ? voices[0].voice : null;
}

function voiceRecognitionConstructor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function startDemoListening() {
  const Recognition = voiceRecognitionConstructor();
  if (!state.demoActive || !state.demoVoiceMode || !Recognition) return;
  const recognition = new Recognition();
  recognition.lang = "ru-RU";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  state.demoRecognition = recognition;
  state.demoAwaitingCustomer = true;
  setDemoStatus("Скажите ответ", "active");
  setDemoVoiceNote("Микрофон ждёт одну реплику. Можно также написать ответ ниже.");
  recognition.onresult = (event) => {
    const phrase = event.results && event.results[0] && event.results[0][0] ? event.results[0][0].transcript.trim() : "";
    if (!phrase || state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    state.demoAwaitingCustomer = false;
    handleDemoReply(phrase);
  };
  recognition.onerror = (event) => {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    state.demoAwaitingCustomer = false;
    state.demoVoiceMode = false;
    document.querySelector("#simulator-reply").disabled = false;
    setDemoStatus(event.error === "no-speech" ? "Не расслышала" : "Голос недоступен", "active");
    setDemoVoiceNote("Не получилось распознать речь. Напишите ответ в поле ниже.");
  };
  recognition.onend = () => {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    if (!state.demoActive || !state.demoAwaitingCustomer) return;
    state.demoAwaitingCustomer = false;
    state.demoVoiceMode = false;
    document.querySelector("#simulator-reply").disabled = false;
    setDemoStatus("Не расслышала", "active");
    setDemoVoiceNote("Голосовой ввод остановился. Продолжите текстом.");
  };
  try {
    recognition.start();
  } catch (error) {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    state.demoAwaitingCustomer = false;
    state.demoVoiceMode = false;
    document.querySelector("#simulator-reply").disabled = false;
    setDemoStatus("Голос недоступен", "active");
    setDemoVoiceNote("Браузер не запустил микрофон. Напишите ответ в поле ниже.");
  }
}

function resetDemoPanel() {
  document.querySelector("#simulator-transcript").innerHTML = '<p class="simulator-placeholder">Позвоните голосом или начните текстовый диалог. Оператор примет заказ и предложит передать его менеджеру.</p>';
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply").value = "";
  document.querySelector("#simulator-reply").disabled = false;
  document.querySelector("#simulator-order").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  setDemoStatus("Ожидание", "idle");
  setDemoVoiceNote("Можно ответить голосом после разрешения микрофона или написать сообщение здесь.");
}

function closeDemo() {
  clearDemoRuntime();
  resetDemoPanel();
  document.querySelector("#demo-simulator").hidden = true;
}

function primeDemoVoice(Recognition) {
  const recognition = new Recognition();
  recognition.lang = "ru-RU";
  state.demoRecognition = recognition;
  let resolved = false;
  const fallback = () => {
    if (resolved) return;
    resolved = true;
    if (state.demoRecognition === recognition) state.demoRecognition = null;
    state.demoVoiceMode = false;
    setDemoVoiceNote("Не удалось включить микрофон. Можно продолжить текстом.");
    speakDemo(DEMO_GREETING);
  };
  recognition.onstart = () => {
    if (resolved) return;
    resolved = true;
    state.demoRecognition = null;
    state.demoVoiceMode = true;
    try {
      recognition.stop();
    } catch (error) {
      // The permission check may already have ended.
    }
    setDemoVoiceNote("Микрофон готов. После реплики оператора можно ответить голосом или текстом.");
    speakDemo(DEMO_GREETING);
  };
  recognition.onerror = fallback;
  recognition.onend = fallback;
  try {
    recognition.start();
  } catch (error) {
    fallback();
  }
}

function startDemo(mode) {
  clearDemoRuntime();
  state.demoActive = true;
  state.demoCompleted = false;
  state.demoStep = 0;
  state.demoOrder = "";
  state.demoVoiceMode = mode === "voice";
  document.querySelector("#simulator-transcript").innerHTML = "";
  document.querySelector("#simulator-order").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = true;
  document.querySelector("#simulator-reply-form").hidden = false;
  document.querySelector("#simulator-reply").value = "";
  document.querySelector("#simulator-reply").disabled = true;
  document.querySelector("#end-demo").hidden = false;
  setDemoStatus(mode === "voice" ? "Подключаем микрофон" : "Начинаем разговор", "active");
  if (mode === "voice") {
    const Recognition = voiceRecognitionConstructor();
    if (Recognition) {
      primeDemoVoice(Recognition);
    } else {
      state.demoVoiceMode = false;
      setDemoVoiceNote("Этот браузер не распознаёт речь. Продолжите текстом.");
      speakDemo(DEMO_GREETING);
    }
    return;
  }
  setDemoVoiceNote("Печатный режим. Реплики оператора будут озвучены, если браузер поддерживает синтез речи.");
  speakDemo(DEMO_GREETING);
}

function handleDemoReply(message) {
  const reply = message.trim().slice(0, 240);
  if (!state.demoActive || state.demoCompleted || !reply) return;
  appendDemoTurn("caller", "Вы", reply);
  const normalized = reply.toLocaleLowerCase("ru-RU");
  const isHoursQuestion = /(работаете|открыты|во сколько|режим|график|до скольки|закрыва)/i.test(normalized);
  const isPaymentQuestion = /(оплат|карт|налич|перевод)/i.test(normalized);
  const isDeliveryQuestion = /(доставляете|зона достав|сколько.*достав|стоимость достав)/i.test(normalized);
  if (isHoursQuestion || isPaymentQuestion || isDeliveryQuestion) {
    let answer = isHoursQuestion
      ? "Да, сегодня мы принимаем заказы до одиннадцати вечера."
      : isPaymentQuestion
        ? "Способ оплаты менеджер подскажет, когда подтвердит заказ."
        : "Да, доставляем по городу. Назовите адрес, пожалуйста, менеджер проверит зону доставки.";
    answer += state.demoStep === 1 ? " А по заказу у меня так: " + state.demoOrder + ". Всё правильно?" : " Что будем заказывать?";
    speakDemo(answer);
    return;
  }
  if (state.demoStep === 0) {
    state.demoOrder = reply;
    state.demoStep = 1;
    speakDemo("Хорошо, записала: " + reply + ". Всё так? Если я ошиблась, поправьте меня.");
    return;
  }
  if (/^(да|верно|правильно|ага|подтверждаю|всё верно|все верно)(?:[,.! ]|$)/i.test(normalized)) {
    state.demoCompleted = true;
    document.querySelector("#simulator-order-detail").textContent = state.demoOrder + " · нужна проверка менеджера";
    speakDemo("Хорошо, спасибо! Записала заказ и передам его менеджеру. Он проверит детали и свяжется с вами для подтверждения.");
    return;
  }
  if (/^(нет|неверно|неправильно|исправление)(?:[,.! ]|$)/i.test(normalized)) {
    const correction = reply.replace(/^(нет|неверно|неправильно|исправление)[,.! ]*/i, "").trim();
    if (correction) {
      state.demoOrder = correction;
      speakDemo("Поняла, исправила: " + correction + ". Теперь всё правильно?");
    } else {
      state.demoOrder = "";
      state.demoStep = 0;
      speakDemo("Хорошо, исправим. Продиктуйте заказ и адрес ещё раз.");
    }
    return;
  }
  state.demoOrder += ". " + reply;
  speakDemo("Добавила это к заказу. Всё верно?");
}

function submitDemoReply(event) {
  event.preventDefault();
  const input = document.querySelector("#simulator-reply");
  const reply = input.value.trim();
  if (!reply || !state.demoActive || !state.demoAwaitingCustomer) return;
  stopDemoRecognition();
  state.demoAwaitingCustomer = false;
  input.value = "";
  handleDemoReply(reply);
}

function handoffCall(id) {
  const call = getCall(id);
  if (!call || call.handoff) return;
  call.handoff = true;
  call.status = "Передан менеджеру";
  call.statusType = "handed";
  call.filter = "handed";
  state.selectedCallId = id;
  renderCalls();
  showToast("Заявка отмечена как переданная менеджеру. Это изменение действует только в демо.");
}

function handoffSimulatedLead() {
  clearDemoRuntime();
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  setDemoStatus("Передано в демо", "done");
  setDemoVoiceNote("Демо-заявка передана только внутри этой страницы.");
  showToast("Заявка передана менеджеру в демонстрационном сценарии.");
}

function endDemo() {
  clearDemoRuntime();
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-reply").disabled = false;
  setDemoStatus("Звонок завершён", "done");
  setDemoVoiceNote("Можно запустить новый голосовой или текстовый сценарий.");
}

function closeMobileMenu() {
  const sidebar = document.querySelector("#sidebar");
  const toggle = document.querySelector("#menu-toggle");
  const backdrop = document.querySelector("#mobile-backdrop");
  sidebar.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  backdrop.hidden = true;
}

function toggleMobileMenu() {
  const sidebar = document.querySelector("#sidebar");
  const toggle = document.querySelector("#menu-toggle");
  const backdrop = document.querySelector("#mobile-backdrop");
  const open = !sidebar.classList.contains("is-open");
  sidebar.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  backdrop.hidden = !open;
}

function copySummary(id) {
  const call = getCall(id);
  if (!call) return;
  const text = call.reason + ". " + call.order + ". Статус: " + call.status + ".";
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Краткая заявка скопирована."),
      () => showToast(text)
    );
  } else {
    showToast(text);
  }
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-view]");
  if (nav) {
    setView(nav.dataset.view);
    return;
  }
  const row = event.target.closest("[data-call-id]");
  if (row && !event.target.closest("[data-action]")) {
    state.selectedCallId = row.dataset.callId;
    renderCalls();
    return;
  }
  const topic = event.target.closest("[data-topic-filter]");
  if (topic) {
    const value = topic.dataset.topicFilter;
    document.querySelectorAll("[data-topic-filter]").forEach((button) => button.classList.toggle("is-selected", button === topic));
    document.querySelectorAll(".knowledge-item").forEach((item) => {
      item.hidden = value !== "all" && item.dataset.topic !== value;
    });
    return;
  }
  const filter = event.target.closest("[data-call-filter]");
  if (filter) {
    state.callFilter = filter.dataset.callFilter;
    document.querySelectorAll("[data-call-filter]").forEach((button) => button.classList.toggle("is-selected", button === filter));
    renderCallRows(document.querySelector("#all-call-list"), filteredCalls(), true);
    return;
  }
  const switchButton = event.target.closest("[data-setting]");
  if (switchButton) {
    const active = switchButton.getAttribute("aria-checked") === "true";
    switchButton.setAttribute("aria-checked", String(!active));
    showToast("Демо-настройка обновлена. Реальная телефония не подключена.");
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  switch (action.dataset.action) {
    case "open-demo":
      openDemo();
      break;
    case "close-demo":
      closeDemo();
      break;
    case "start-demo":
      startDemo("voice");
      break;
    case "start-text-demo":
      startDemo("text");
      break;
    case "end-demo":
      endDemo();
      break;
    case "send-sim-lead":
      handoffSimulatedLead();
      break;
    case "show-unanswered":
      state.callFilter = "review";
      document.querySelectorAll("[data-call-filter]").forEach((button) => button.classList.toggle("is-selected", button.dataset.callFilter === "review"));
      setView("calls");
      renderCallRows(document.querySelector("#all-call-list"), filteredCalls(), true);
      break;
    case "handoff":
      handoffCall(action.dataset.callId);
      break;
    case "copy-summary":
      copySummary(action.dataset.callId);
      break;
    case "toggle-line":
      state.lineEnabled = !state.lineEnabled;
      renderLineState();
      showToast(state.lineEnabled ? "Демо-режим включён. Звонки не переадресуются." : "Демо-режим выключен.");
      break;
    case "save-settings":
      showToast("Выбор сохранён только в текущем демо.");
      break;
    case "profile":
      showToast("Профиль владельца показан для демонстрации.");
      break;
  }
});

document.querySelector("#menu-toggle").addEventListener("click", toggleMobileMenu);
document.querySelector("#mobile-backdrop").addEventListener("click", closeMobileMenu);
document.querySelector("#simulator-reply-form").addEventListener("submit", submitDemoReply);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileMenu();
});

renderChart();
renderCalls();
renderLineState();
animateView(document.querySelector('[data-page="overview"]'));
