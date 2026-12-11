const calls = [
  {
    id: "c01", time: "Today, 18:42", caller: "Hidden number · 214", reason: "Delivery order", duration: "2:14",
    status: "Needs review", statusType: "review", filter: "review", date: "today",
    order: "2 pizzas · delivery", handoff: false,
    transcript: [
      ["caller", "Customer", "Good evening, are you still taking orders?"],
      ["agent", "Operator", "Yes, delivery is open today until 23:00. What would you like to order?"],
      ["caller", "Customer", "Two pizzas: margarita and mushroom. Delivery to Vishnevaya Street, 8."],
      ["agent", "Operator", "I wrote down two pizzas and the address Vishnevaya Street, 8. Is that right?"],
      ["caller", "Customer", "Yes, thank you."],
      ["agent", "Operator", "I wrote down the details and will send them to the manager to check."]
    ]
  },
  {
    id: "c02", time: "Today, 17:16", caller: "Hidden number · 903", reason: "Delivery question", duration: "1:08",
    status: "Sent to manager", statusType: "handed", filter: "handed", date: "today",
    order: "Check the delivery area", handoff: true,
    transcript: [
      ["caller", "Customer", "Do you deliver to the Sovetsky district?"],
      ["agent", "Operator", "I do not want to give you the wrong area. I will send the address to the manager, and he will check delivery."],
      ["caller", "Customer", "OK, please call me back."]
    ]
  },
  {
    id: "c03", time: "Today, 15:53", caller: "Hidden number · 671", reason: "Work hours", duration: "0:42",
    status: "Answered", statusType: "handed", filter: "handed", date: "today",
    order: "Question closed", handoff: true,
    transcript: [
      ["caller", "Customer", "Do you work on Sundays?"],
      ["agent", "Operator", "Yes, on Sundays we take orders until 22:00."]
    ]
  },
  {
    id: "c04", time: "Fri, 20:57", caller: "Hidden number · 044", reason: "Order, line was busy", duration: "2:31",
    status: "Sent to manager", statusType: "handed", filter: "handed", date: "week",
    order: "Pizza · drink", handoff: true,
    transcript: [
      ["caller", "Customer", "Can I order a pizza for pickup?"],
      ["agent", "Operator", "Of course. Which pizza should we make?"],
      ["caller", "Customer", "A margarita. I will pick it up myself."]
    ]
  },
  {
    id: "c05", time: "Fri, 19:34", caller: "Hidden number · 562", reason: "Payment question", duration: "0:56",
    status: "Needs review", statusType: "review", filter: "review", date: "week",
    order: "Check the payment method", handoff: false,
    transcript: [
      ["caller", "Customer", "Can I pay the courier by card?"],
      ["agent", "Operator", "I will check the payment method for your address and send the question to the manager."]
    ]
  },
  {
    id: "c06", time: "Thu, 21:12", caller: "Hidden number · 138", reason: "Order after the shift", duration: "2:07",
    status: "Sent to manager", statusType: "handed", filter: "handed", date: "week",
    order: "Dinner · delivery", handoff: true,
    transcript: [
      ["caller", "Customer", "Can I still order before closing?"],
      ["agent", "Operator", "Yes, I will write down the order and ask the manager to confirm the details."]
    ]
  },
  {
    id: "c07", time: "Thu, 18:29", caller: "Hidden number · 720", reason: "Could not confirm the address", duration: "0:37",
    status: "Needs review", statusType: "review", filter: "review", date: "week",
    order: "Needs a callback", handoff: false,
    transcript: [
      ["caller", "Customer", "I am outside, I will tell you the address now."],
      ["agent", "Operator", "The line is breaking up. I will ask the manager to call you back."]
    ]
  },
  {
    id: "c08", time: "Wed, 19:05", caller: "Hidden number · 391", reason: "Menu question", duration: "0:51",
    status: "Answered", statusType: "handed", filter: "handed", date: "week",
    order: "Pizza ingredients", handoff: true,
    transcript: [
      ["caller", "Customer", "Is there onion in the mushroom pizza?"],
      ["agent", "Operator", "I need to check the ingredients in the menu. I will send the question to a team member."]
    ]
  }
];

const weeklyCalls = [
  { day: "Sat", answered: 9, missed: 3 },
  { day: "Sun", answered: 11, missed: 2 },
  { day: "Mon", answered: 9, missed: 4 },
  { day: "Tue", answered: 13, missed: 2 },
  { day: "Wed", answered: 14, missed: 3 },
  { day: "Thu", answered: 16, missed: 4 },
  { day: "Fri", answered: 10, missed: 5 }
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

const DEMO_GREETING = "Hello! Adil Call Center is on the line. What would you like to order?";

const pageNames = {
  overview: "Overview",
  calls: "Calls",
  answers: "Operator answers",
  line: "Line settings"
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
  chart.setAttribute("aria-label", "This week: " + total + " incoming calls, 23 of them with no answer.");
  chart.innerHTML = weeklyCalls.map((item, i) => {
    const answered = ((item.answered / max) * 100).toFixed(2);
    const missed = ((item.missed / max) * 100).toFixed(2);
    const dayTotal = item.answered + item.missed;
    return '<div class="chart-column" style="--bar-i:' + i + '" title="' + item.day + ": " + dayTotal + " calls, " + item.missed + ' with no answer">' +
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
    target.innerHTML = '<div class="call-row-empty">There are no calls for this filter yet.</div>';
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
      '<span class="speaker-mark" aria-hidden="true">' + (agent ? 'O' : 'C') + '</span>' +
      '<div class="turn-copy"><strong>' + name + '</strong><p>' + text + '</p></div></div>';
  }).join("");
}

function renderDetail(target, call) {
  if (!target) return;
  if (!call) {
    target.innerHTML = '<div class="detail-empty">' + icon("phone") + '<strong>Choose a call</strong><p>Here you will see the call script and the order the operator collected.</p></div>';
    return;
  }
  let summary;
  if (call.statusType === "review") {
    summary = '<div class="order-summary"><span class="order-check">' + icon("clock") + '</span><div><strong>Needs a manager check</strong><p>' + call.order + '</p></div></div>';
  } else {
    summary = '<div class="order-summary"><span class="order-check">' + icon("check") + '</span><div><strong>' + call.order + '</strong><p>' + (call.status === "Answered" ? "Question closed in the call" : "Order sent to the team") + '</p></div></div>';
  }
  const action = call.handoff
    ? '<button class="button button-secondary" type="button" disabled aria-disabled="true">Already sent</button>'
    : '<button class="button button-primary" type="button" data-action="handoff" data-call-id="' + call.id + '">Send to manager ' + icon("arrow", true) + '</button>';
  target.innerHTML = '<div class="detail-header">' +
    '<div class="detail-headline"><div class="detail-name"><h3>' + call.reason + '</h3><span>' + call.caller + '</span></div><span class="detail-time">' + call.time + '</span></div>' +
    '<div class="detail-meta">' + statusMarkup(call) + '<span class="detail-duration">' + icon("clock", true) + call.duration + '</span></div></div>' +
    '<div class="transcript" aria-label="Demo call text">' + renderTranscript(call.transcript) + '</div>' +
    summary + '<div class="detail-actions">' + action + '<button class="text-action" type="button" data-action="copy-summary" data-call-id="' + call.id + '">Copy the order</button></div>';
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
  if (label) label.textContent = state.lineEnabled ? "Demo mode is on" : "Not connected";
  const lineButton = document.querySelector('[data-action="toggle-line"]');
  if (lineButton) {
    lineButton.setAttribute("aria-pressed", String(state.lineEnabled));
    lineButton.setAttribute("aria-label", state.lineEnabled ? "Turn off the demo mode for the line" : "Turn on the demo mode for the line");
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
    setDemoStatus("Order collected", "done");
    setDemoVoiceNote("The order is still a demo. Send it to the manager to finish the script.");
    return;
  }
  state.demoAwaitingCustomer = true;
  input.disabled = false;
  if (state.demoVoiceMode) {
    startDemoListening();
  } else {
    setDemoStatus("Your reply", "active");
    setDemoVoiceNote("Write your reply. In a browser with speech recognition, you can start a new voice test.");
  }
}

function speakDemo(message) {
  appendDemoTurn("agent", "On the Line", message);
  state.demoAwaitingCustomer = false;
  document.querySelector("#simulator-reply").disabled = true;
  setDemoStatus("Operator is speaking", "active");
  const token = ++state.demoSpeechToken;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    setDemoVoiceNote("Voice output is not available in this browser. Continue the chat in text.");
    finishDemoSpeech(token);
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(message);
  utterance.lang = "en-US";
  utterance.rate = 0.96;
  utterance.pitch = 1.02;
  utterance.volume = 1;
  const englishVoice = getPreferredEnglishVoice();
  if (englishVoice) utterance.voice = englishVoice;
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

function getPreferredEnglishVoice() {
  const voices = window.speechSynthesis.getVoices()
    .filter((voice) => /^en(?:-|$)/i.test(voice.lang))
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
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  state.demoRecognition = recognition;
  state.demoAwaitingCustomer = true;
  setDemoStatus("Say your reply", "active");
  setDemoVoiceNote("The microphone is waiting for one reply. You can also write your reply below.");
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
    setDemoStatus(event.error === "no-speech" ? "I did not hear you" : "Voice is not available", "active");
    setDemoVoiceNote("I could not understand the speech. Write your reply in the box below.");
  };
  recognition.onend = () => {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    if (!state.demoActive || !state.demoAwaitingCustomer) return;
    state.demoAwaitingCustomer = false;
    state.demoVoiceMode = false;
    document.querySelector("#simulator-reply").disabled = false;
    setDemoStatus("I did not hear you", "active");
    setDemoVoiceNote("Voice input stopped. Continue in text.");
  };
  try {
    recognition.start();
  } catch (error) {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    state.demoAwaitingCustomer = false;
    state.demoVoiceMode = false;
    document.querySelector("#simulator-reply").disabled = false;
    setDemoStatus("Voice is not available", "active");
    setDemoVoiceNote("The browser did not start the microphone. Write your reply in the box below.");
  }
}

function resetDemoPanel() {
  document.querySelector("#simulator-transcript").innerHTML = '<p class="simulator-placeholder">Call by voice or start a text chat. The operator will take the order and offer to send it to the manager.</p>';
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply").value = "";
  document.querySelector("#simulator-reply").disabled = false;
  document.querySelector("#simulator-order").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  setDemoStatus("Waiting", "idle");
  setDemoVoiceNote("You can reply by voice after you allow the microphone, or write a message here.");
}

function closeDemo() {
  clearDemoRuntime();
  resetDemoPanel();
  document.querySelector("#demo-simulator").hidden = true;
}

function primeDemoVoice(Recognition) {
  const recognition = new Recognition();
  recognition.lang = "en-US";
  state.demoRecognition = recognition;
  let resolved = false;
  const fallback = () => {
    if (resolved) return;
    resolved = true;
    if (state.demoRecognition === recognition) state.demoRecognition = null;
    state.demoVoiceMode = false;
    setDemoVoiceNote("I could not turn on the microphone. You can continue in text.");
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
    setDemoVoiceNote("The microphone is ready. After the operator speaks, you can reply by voice or in text.");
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
  setDemoStatus(mode === "voice" ? "Connecting the microphone" : "Starting the call", "active");
  if (mode === "voice") {
    const Recognition = voiceRecognitionConstructor();
    if (Recognition) {
      primeDemoVoice(Recognition);
    } else {
      state.demoVoiceMode = false;
      setDemoVoiceNote("This browser does not recognise speech. Continue in text.");
      speakDemo(DEMO_GREETING);
    }
    return;
  }
  setDemoVoiceNote("Text mode. The operator lines will be read aloud if the browser supports speech.");
  speakDemo(DEMO_GREETING);
}

function handleDemoReply(message) {
  const reply = message.trim().slice(0, 240);
  if (!state.demoActive || state.demoCompleted || !reply) return;
  appendDemoTurn("caller", "You", reply);
  const normalized = reply.toLocaleLowerCase("en-US");
  const isHoursQuestion = /(open|working|hours|what time|schedule|close|closing)/i.test(normalized);
  const isPaymentQuestion = /(pay|payment|card|cash)/i.test(normalized);
  const isDeliveryQuestion = /(deliver|delivery|delivery area|how long.*deliver|delivery cost)/i.test(normalized);
  if (isHoursQuestion || isPaymentQuestion || isDeliveryQuestion) {
    let answer = isHoursQuestion
      ? "Yes, today we take orders until eleven in the evening."
      : isPaymentQuestion
        ? "The manager will tell you the payment method when he confirms the order."
        : "Yes, we deliver across the city. Please tell me the address, and the manager will check the delivery area.";
    answer += state.demoStep === 1 ? " And for the order I have this: " + state.demoOrder + ". Is that right?" : " What would you like to order?";
    speakDemo(answer);
    return;
  }
  if (state.demoStep === 0) {
    state.demoOrder = reply;
    state.demoStep = 1;
    speakDemo("OK, I wrote down: " + reply + ". Is that right? If I made a mistake, please correct me.");
    return;
  }
  if (/^(yes|correct|right|ok|confirm|that is right|that's right)(?:[,.! ]|$)/i.test(normalized)) {
    state.demoCompleted = true;
    document.querySelector("#simulator-order-detail").textContent = state.demoOrder + " · needs a manager check";
    speakDemo("OK, thank you! I wrote down the order and will send it to the manager. He will check the details and contact you to confirm.");
    return;
  }
  if (/^(no|wrong|incorrect|correction)(?:[,.! ]|$)/i.test(normalized)) {
    const correction = reply.replace(/^(no|wrong|incorrect|correction)[,.! ]*/i, "").trim();
    if (correction) {
      state.demoOrder = correction;
      speakDemo("I see, I fixed it: " + correction + ". Is everything right now?");
    } else {
      state.demoOrder = "";
      state.demoStep = 0;
      speakDemo("OK, let us fix it. Please tell me the order and the address again.");
    }
    return;
  }
  state.demoOrder += ". " + reply;
  speakDemo("I added this to the order. Is that right?");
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
  call.status = "Sent to manager";
  call.statusType = "handed";
  call.filter = "handed";
  state.selectedCallId = id;
  renderCalls();
  showToast("The order is marked as sent to the manager. This change works only in the demo.");
}

function handoffSimulatedLead() {
  clearDemoRuntime();
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  setDemoStatus("Sent in the demo", "done");
  setDemoVoiceNote("The demo order was sent only inside this page.");
  showToast("The order was sent to the manager in the demo script.");
}

function endDemo() {
  clearDemoRuntime();
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-reply").disabled = false;
  setDemoStatus("Call ended", "done");
  setDemoVoiceNote("You can start a new voice or text script.");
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
  const text = call.reason + ". " + call.order + ". Status: " + call.status + ".";
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Short order copied."),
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
    showToast("Demo setting updated. Real phone service is not connected.");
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
      showToast(state.lineEnabled ? "Demo mode is on. Calls are not forwarded." : "Demo mode is off.");
      break;
    case "save-settings":
      showToast("Your choice is saved only in this demo.");
      break;
    case "profile":
      showToast("The owner profile is shown for the demo.");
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
