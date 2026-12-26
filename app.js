"use strict";
/* On the Line — voice operator demo. Browser simulation, fictional data.
   Language: EN by default on first visit, EN|RU switcher, choice saved.
   UI, transcripts, operator script, TTS and speech recognition all follow
   the selected language. */

const LANG_KEY = "on-the-line-lang";
let lang = "en";
try {
  const saved = window.localStorage.getItem(LANG_KEY);
  if (saved === "en" || saved === "ru") lang = saved;
} catch (error) { /* storage unavailable: stay EN */ }

const I18N = {
  en: {
    docTitle: "On the Line · Calls under control",
    docDescription: "Demo of a voice AI operator for incoming calls to a small food delivery service. Browser simulation with fictional data, by Adil.",
    skip: "Skip to content",
    sidebarLabel: "Sidebar",
    brandLabel: "Adil, on the line, portfolio",
    brandName: "on the line",
    workspaceName: "Adil Call Center",
    workspace: "workspace",
    navCaption: "Work",
    mainNav: "Main navigation",
    navOverview: "Overview",
    navCalls: "Calls",
    navAnswers: "Operator answers",
    navLine: "Line settings",
    planTitle: "One-line test",
    planText: "No phone number connected",
    demoBadge: "DEMO",
    owner: "owner",
    profileSettings: "Profile settings",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    portfolioLabel: "Adil, portfolio",
    demoData: "Demo data",
    dateLabel: "Sat, 5 December",
    langLabel: "Language",
    simEyebrow: "SCRIPT TEST · SIMULATION",
    simTitle: "Demo call to the operator",
    statusWaiting: "Waiting",
    closeDemo: "Close demo call",
    simPlaceholder: "Call by voice or start a text chat. The operator will take the order and offer to send it to the manager.",
    yourReply: "Your reply",
    replyPlaceholder: "Example: two pizzas to Vishnevaya Street, 8",
    replyButton: "Reply",
    voiceNoteIdle: "You can reply by voice after you allow the microphone, or write a message here.",
    demoDisclaimer: "This is a scripted simulation in the browser, not a real call and not an AI model. Speech recognition depends on the browser and may use its services. Do not enter personal data.",
    orderCollected: "Order collected",
    callByVoice: "Call by voice",
    startText: "Start with text",
    endCall: "End call",
    sendManager: "Send to manager",
    overviewEyebrow: 'ADIL CALL CENTER <span class="eyebrow-separator">/</span> LAST 7 DAYS',
    overviewTitle: "Missed calls",
    overviewSubtitle: "See how many calls got no answer and what the operator sent to the team.",
    tryDemo: "Try a demo call",
    insightText: "<strong>23 calls could have had no answer.</strong> In this example, the operator took 17 calls and sent 9 orders to the manager.",
    lookCalls: "Look at the calls",
    weeklyEyebrow: "WEEKLY REVIEW",
    activityTitle: "When customers called",
    incomingMeta: "105 incoming",
    legendAnswered: "Answered",
    legendMissed: "No answer",
    chartLabel: "Chart of incoming calls by day of the week",
    chartAria: "This week: {total} incoming calls, 23 of them with no answer.",
    chartTitle: "{day}: {total} calls, {missed} with no answer",
    chartFootnote: "23 calls with no answer in total",
    madeUpData: "Made-up data",
    trialBadge: "TRIAL",
    oneLineEyebrow: "ONE LINE",
    lineTitle: "Answer when the team is busy",
    lineDescription: "Show the owner the script for calls after the shift or when the line is busy.",
    routeBusy: "Line is busy",
    routeBusyWhen: "After 3 rings",
    routeHours: "Outside work hours",
    routeHoursWhen: "After 21:00",
    lineDisclaimer: "This is a test in the browser. No number is connected.",
    logEyebrow: "LOG",
    recentTitle: "Latest calls",
    allCalls: "All calls",
    recentListLabel: "Latest incoming calls",
    callDetailLabel: "Call details",
    callsEyebrow: 'ADIL CALL CENTER <span class="eyebrow-separator">/</span> LOG',
    callsTitle: "All calls",
    callsSubtitle: "Examples of incoming calls and the result of each call.",
    testCall: "Test call",
    callFilterLabel: "Call filter",
    filterAll: "All",
    filterReview: "Needs review",
    filterSent: "Sent",
    callLogLabel: "Call log",
    answersEyebrow: "OPERATOR KNOWLEDGE",
    answersTitle: "Answers to common questions",
    answersSubtitle: "An example of what the operator can answer without the team.",
    examplesCount: "4 examples",
    knowledgeIntro: "Check the wording and work hours before you connect it. This is a demo set for now; it is not used in calls.",
    topicLabel: "Answer categories",
    topicAll: "All topics",
    topicHours: "Work hours",
    topicDelivery: "Delivery",
    topicPayment: "Payment",
    q1: "Until what time do you take orders?",
    a1: "“Today we take orders until 23:00. Shall I show you the menu?”",
    a1note: "Check the work hours for each day",
    q2: "How long will the courier take?",
    a2: "“Delivery time depends on the address and how busy the kitchen is. I will send the address to the manager, and he will confirm the time.”",
    a2note: "Do not promise an exact time without checking with the kitchen",
    q3: "Do you deliver to my area?",
    a3: "“Tell me the address, and the manager will check the delivery area.”",
    a3note: "The delivery area must come from the real menu",
    q4: "Can I pay the courier by card?",
    a4: "“I will check the payment options for your address and send the question to the manager.”",
    a4note: "The payment method is not confirmed for this demo example",
    routingEyebrow: "ROUTING",
    linePageTitle: "Line settings",
    lineSubtitle: "Choose when to show the voice operator. Changes work only in the demo for now.",
    whenEyebrow: "WHEN TO ANSWER",
    coverageTitle: "Call forwarding rules",
    coverageText: "The operator takes a call only in the cases you choose. Staff keep priority during work hours.",
    settingBusy: "If the line is busy",
    settingBusyText: "After three rings with no answer",
    settingBusyLabel: "Turn on the operator when the line is busy",
    settingHours: "After closing",
    settingHoursText: "Every day, from 21:00 to 09:00",
    settingHoursLabel: "Turn on the operator after closing",
    settingHandoff: "Send an unsure answer to the manager",
    settingHandoffText: "Make a note for the manager",
    settingHandoffLabel: "Send an unsure answer to the manager",
    settingFootnote: "Real hours and handoff rules are not set up yet.",
    firstStepEyebrow: "FIRST STEP",
    singleLineTitle: "Test on one line",
    singleLineText: "First, look at an example chat. No phone number or phone company is connected.",
    testNumber: "Test number",
    testNumberText: "Add it after you choose a provider",
    noNumber: "NO NUMBER",
    priceEyebrow: "PRICE",
    priceValue: "After the pilot",
    priceText: "priced from real minutes and results",
    priceNote: "No price is promised in this demo.",
    saveChoice: "Save choice",
    showSimulation: "Show simulation",
    riskText: "<strong>Before launch, check speed and accuracy.</strong> In a real pilot, measure the pause before the first reply, the share of finished calls, and mistakes in order details.",
    footerDemo: "Demo by Adil · fictional data, browser simulation",
    footerPortfolio: "Adil — portfolio",
    footerVoice: "Voice calls are not connected",
    /* dynamic */
    hiddenNumber: "Hidden number · {n}",
    customer: "Customer",
    operator: "Operator",
    you: "You",
    statusReview: "Needs review",
    statusHanded: "Sent to manager",
    statusAnswered: "Answered",
    noCallsFilter: "There are no calls for this filter yet.",
    chooseCall: "Choose a call",
    chooseCallText: "Here you will see the call script and the order the operator collected.",
    needsCheck: "Needs a manager check",
    questionClosed: "Question closed in the call",
    orderSentTeam: "Order sent to the team",
    alreadySent: "Already sent",
    copyOrder: "Copy the order",
    demoTranscriptLabel: "Demo call text",
    copyStatus: "Status: {status}.",
    toastCopied: "Short order copied.",
    toastHandoff: "The order is marked as sent to the manager. This change works only in the demo.",
    toastSetting: "Demo setting updated. Real phone service is not connected.",
    toastLineOn: "Demo mode is on. Calls are not forwarded.",
    toastLineOff: "Demo mode is off.",
    toastSaved: "Your choice is saved only in this demo.",
    toastProfile: "The owner profile is shown for the demo.",
    toastSimSent: "The order was sent to the manager in the demo script.",
    lineOn: "Demo mode is on",
    lineOff: "Not connected",
    lineOnLabel: "Turn off the demo mode for the line",
    lineOffLabel: "Turn on the demo mode for the line",
    days: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
    /* simulator */
    stConnectingMic: "Connecting the microphone",
    stStarting: "Starting the call",
    stSpeaking: "Operator is speaking",
    stYourReply: "Your reply",
    stSayReply: "Say your reply",
    stNotHeard: "I did not hear you",
    stVoiceUnavailable: "Voice is not available",
    stOrderCollected: "Order collected",
    stSentDemo: "Sent in the demo",
    stEnded: "Call ended",
    noteMicReady: "The microphone is ready. After the operator speaks, you can reply by voice or in text.",
    noteMicFailed: "I could not turn on the microphone. You can continue in text.",
    noteNoRecognition: "This browser does not recognise speech. Continue in text.",
    noteTextMode: "Text mode. The operator lines will be read aloud if the browser supports speech.",
    noteNoVoiceOut: "Voice output is not available in this browser. Continue the chat in text.",
    noteWriteReply: "Write your reply. In a browser with speech recognition, you can start a new voice test.",
    noteListening: "The microphone is waiting for one reply. You can also write your reply below.",
    noteNotUnderstood: "I could not understand the speech. Write your reply in the box below.",
    noteVoiceStopped: "Voice input stopped. Continue in text.",
    noteMicNotStarted: "The browser did not start the microphone. Write your reply in the box below.",
    noteOrderDemo: "The order is still a demo. Send it to the manager to finish the script.",
    noteSentDemo: "The demo order was sent only inside this page.",
    noteEnded: "You can start a new voice or text script.",
    orderDetail: "{order} · needs a manager check",
    /* operator script (spoken + shown, same text) */
    scriptGreeting: "Hello! Adil Call Center is on the line. What would you like to order?",
    scriptHours: "Yes, today we take orders until eleven in the evening.",
    scriptPayment: "The manager will tell you the payment method when he confirms the order.",
    scriptDelivery: "Yes, we deliver across the city. Please tell me the address, and the manager will check the delivery area.",
    scriptAskOrder: "What would you like to order?",
    scriptConfirmOrder: "And for the order I have this: {order}. Is that right?",
    scriptWroteDown: "OK, I wrote down: {order}. Is that right? If I made a mistake, please correct me.",
    scriptDone: "OK, thank you! I wrote down the order and will send it to the manager. He will check the details and contact you to confirm.",
    scriptFixed: "I see, I fixed it: {order}. Is everything right now?",
    scriptRedo: "OK, let us fix it. Please tell me the order and the address again.",
    scriptAdded: "I added this to the order. Is that right?"
  },
  ru: {
    docTitle: "На линии · Звонки под контролем",
    docDescription: "Демо голосового оператора для входящих звонков небольшой службы доставки еды. Симуляция в браузере с вымышленными данными, автор Adil.",
    skip: "Перейти к содержимому",
    sidebarLabel: "Боковая панель",
    brandLabel: "Adil, на линии, портфолио",
    brandName: "на линии",
    workspaceName: "Колл-центр Adil",
    workspace: "рабочее пространство",
    navCaption: "Работа",
    mainNav: "Основная навигация",
    navOverview: "Обзор",
    navCalls: "Звонки",
    navAnswers: "Ответы оператора",
    navLine: "Настройки линии",
    planTitle: "Тест на одной линии",
    planText: "Номер телефона не подключён",
    demoBadge: "ДЕМО",
    owner: "владелец",
    profileSettings: "Настройки профиля",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    portfolioLabel: "Adil, портфолио",
    demoData: "Демо-данные",
    dateLabel: "сб, 5 декабря",
    langLabel: "Язык",
    simEyebrow: "ТЕСТ СЦЕНАРИЯ · СИМУЛЯЦИЯ",
    simTitle: "Демо-звонок оператору",
    statusWaiting: "Ожидание",
    closeDemo: "Закрыть демо-звонок",
    simPlaceholder: "Позвоните голосом или начните текстовый чат. Оператор примет заказ и предложит отправить его менеджеру.",
    yourReply: "Ваш ответ",
    replyPlaceholder: "Пример: две пиццы на Вишнёвую улицу, 8",
    replyButton: "Ответить",
    voiceNoteIdle: "Можно ответить голосом, разрешив микрофон, или написать сообщение здесь.",
    demoDisclaimer: "Это сценарная симуляция в браузере, а не настоящий звонок и не модель искусственного интеллекта. Распознавание речи зависит от браузера и может использовать его сервисы. Не вводите личные данные.",
    orderCollected: "Заказ собран",
    callByVoice: "Позвонить голосом",
    startText: "Начать текстом",
    endCall: "Завершить звонок",
    sendManager: "Отправить менеджеру",
    overviewEyebrow: 'КОЛЛ-ЦЕНТР ADIL <span class="eyebrow-separator">/</span> ПОСЛЕДНИЕ 7 ДНЕЙ',
    overviewTitle: "Пропущенные звонки",
    overviewSubtitle: "Посмотрите, сколько звонков остались без ответа и что оператор отправил команде.",
    tryDemo: "Попробовать демо-звонок",
    insightText: "<strong>23 звонка могли остаться без ответа.</strong> В этом примере оператор принял 17 звонков и отправил 9 заказов менеджеру.",
    lookCalls: "Посмотреть звонки",
    weeklyEyebrow: "ОБЗОР НЕДЕЛИ",
    activityTitle: "Когда звонили клиенты",
    incomingMeta: "105 входящих",
    legendAnswered: "Отвечено",
    legendMissed: "Без ответа",
    chartLabel: "График входящих звонков по дням недели",
    chartAria: "На этой неделе: {total} входящих звонков, 23 из них без ответа.",
    chartTitle: "{day}: звонков {total}, без ответа {missed}",
    chartFootnote: "Всего 23 звонка без ответа",
    madeUpData: "Вымышленные данные",
    trialBadge: "ПРОБНЫЙ",
    oneLineEyebrow: "ОДНА ЛИНИЯ",
    lineTitle: "Отвечать, когда команда занята",
    lineDescription: "Покажите владельцу сценарий для звонков после смены или когда линия занята.",
    routeBusy: "Линия занята",
    routeBusyWhen: "После 3 гудков",
    routeHours: "Вне рабочих часов",
    routeHoursWhen: "После 21:00",
    lineDisclaimer: "Это тест в браузере. Номер не подключён.",
    logEyebrow: "ЖУРНАЛ",
    recentTitle: "Последние звонки",
    allCalls: "Все звонки",
    recentListLabel: "Последние входящие звонки",
    callDetailLabel: "Детали звонка",
    callsEyebrow: 'КОЛЛ-ЦЕНТР ADIL <span class="eyebrow-separator">/</span> ЖУРНАЛ',
    callsTitle: "Все звонки",
    callsSubtitle: "Примеры входящих звонков и результат каждого звонка.",
    testCall: "Тестовый звонок",
    callFilterLabel: "Фильтр звонков",
    filterAll: "Все",
    filterReview: "Нужна проверка",
    filterSent: "Отправлено",
    callLogLabel: "Журнал звонков",
    answersEyebrow: "ЗНАНИЯ ОПЕРАТОРА",
    answersTitle: "Ответы на частые вопросы",
    answersSubtitle: "Пример того, на что оператор может ответить без команды.",
    examplesCount: "4 примера",
    knowledgeIntro: "Проверьте формулировки и рабочие часы перед подключением. Пока это демо-набор; в звонках он не используется.",
    topicLabel: "Категории ответов",
    topicAll: "Все темы",
    topicHours: "Рабочие часы",
    topicDelivery: "Доставка",
    topicPayment: "Оплата",
    q1: "До скольки вы принимаете заказы?",
    a1: "«Сегодня принимаем заказы до 23:00. Показать меню?»",
    a1note: "Проверьте рабочие часы на каждый день",
    q2: "Сколько будет ехать курьер?",
    a2: "«Время доставки зависит от адреса и загрузки кухни. Я отправлю адрес менеджеру, и он подтвердит время».",
    a2note: "Не обещайте точное время без проверки с кухней",
    q3: "Вы доставляете в мой район?",
    a3: "«Назовите адрес, и менеджер проверит зону доставки».",
    a3note: "Зона доставки должна браться из настоящего меню",
    q4: "Можно оплатить курьеру картой?",
    a4: "«Я проверю варианты оплаты для вашего адреса и отправлю вопрос менеджеру».",
    a4note: "Способ оплаты для этого демо-примера не подтверждён",
    routingEyebrow: "МАРШРУТИЗАЦИЯ",
    linePageTitle: "Настройки линии",
    lineSubtitle: "Выберите, когда показывать голосового оператора. Изменения пока работают только в демо.",
    whenEyebrow: "КОГДА ОТВЕЧАТЬ",
    coverageTitle: "Правила переадресации звонков",
    coverageText: "Оператор берёт звонок только в выбранных вами случаях. В рабочие часы приоритет у сотрудников.",
    settingBusy: "Если линия занята",
    settingBusyText: "После трёх гудков без ответа",
    settingBusyLabel: "Включать оператора, когда линия занята",
    settingHours: "После закрытия",
    settingHoursText: "Каждый день, с 21:00 до 09:00",
    settingHoursLabel: "Включать оператора после закрытия",
    settingHandoff: "Отправлять неуверенный ответ менеджеру",
    settingHandoffText: "Сделать заметку для менеджера",
    settingHandoffLabel: "Отправлять неуверенный ответ менеджеру",
    settingFootnote: "Настоящие часы и правила передачи пока не настроены.",
    firstStepEyebrow: "ПЕРВЫЙ ШАГ",
    singleLineTitle: "Тест на одной линии",
    singleLineText: "Сначала посмотрите пример чата. Номер телефона и телефонная компания не подключены.",
    testNumber: "Тестовый номер",
    testNumberText: "Добавьте после выбора провайдера",
    noNumber: "НЕТ НОМЕРА",
    priceEyebrow: "ЦЕНА",
    priceValue: "После пилота",
    priceText: "цена из реальных минут и результатов",
    priceNote: "В этом демо цена не обещается.",
    saveChoice: "Сохранить выбор",
    showSimulation: "Показать симуляцию",
    riskText: "<strong>Перед запуском проверьте скорость и точность.</strong> В настоящем пилоте измерьте паузу перед первым ответом, долю завершённых звонков и ошибки в деталях заказа.",
    footerDemo: "Демо от Adil · вымышленные данные, симуляция в браузере",
    footerPortfolio: "Adil — портфолио",
    footerVoice: "Голосовые звонки не подключены",
    hiddenNumber: "Скрытый номер · {n}",
    customer: "Клиент",
    operator: "Оператор",
    you: "Вы",
    statusReview: "Нужна проверка",
    statusHanded: "Отправлено менеджеру",
    statusAnswered: "Отвечено",
    noCallsFilter: "Для этого фильтра звонков пока нет.",
    chooseCall: "Выберите звонок",
    chooseCallText: "Здесь вы увидите сценарий звонка и заказ, который собрал оператор.",
    needsCheck: "Нужна проверка менеджера",
    questionClosed: "Вопрос закрыт в звонке",
    orderSentTeam: "Заказ отправлен команде",
    alreadySent: "Уже отправлено",
    copyOrder: "Скопировать заказ",
    demoTranscriptLabel: "Текст демо-звонка",
    copyStatus: "Статус: {status}.",
    toastCopied: "Краткий заказ скопирован.",
    toastHandoff: "Заказ отмечен как отправленный менеджеру. Это изменение работает только в демо.",
    toastSetting: "Демо-настройка обновлена. Настоящая телефонная служба не подключена.",
    toastLineOn: "Демо-режим включён. Звонки не переадресуются.",
    toastLineOff: "Демо-режим выключен.",
    toastSaved: "Ваш выбор сохранён только в этом демо.",
    toastProfile: "Профиль владельца показан для демо.",
    toastSimSent: "Заказ отправлен менеджеру в демо-сценарии.",
    lineOn: "Демо-режим включён",
    lineOff: "Не подключено",
    lineOnLabel: "Выключить демо-режим линии",
    lineOffLabel: "Включить демо-режим линии",
    days: ["сб", "вс", "пн", "вт", "ср", "чт", "пт"],
    stConnectingMic: "Подключение микрофона",
    stStarting: "Начало звонка",
    stSpeaking: "Оператор говорит",
    stYourReply: "Ваш ответ",
    stSayReply: "Скажите ваш ответ",
    stNotHeard: "Я вас не услышал",
    stVoiceUnavailable: "Голос недоступен",
    stOrderCollected: "Заказ собран",
    stSentDemo: "Отправлено в демо",
    stEnded: "Звонок завершён",
    noteMicReady: "Микрофон готов. После слов оператора можно ответить голосом или текстом.",
    noteMicFailed: "Не удалось включить микрофон. Можно продолжить текстом.",
    noteNoRecognition: "Этот браузер не распознаёт речь. Продолжите текстом.",
    noteTextMode: "Текстовый режим. Реплики оператора будут озвучены, если браузер поддерживает речь.",
    noteNoVoiceOut: "Голосовой вывод недоступен в этом браузере. Продолжите чат текстом.",
    noteWriteReply: "Напишите ваш ответ. В браузере с распознаванием речи можно начать новый голосовой тест.",
    noteListening: "Микрофон ждёт один ответ. Можно также написать ответ ниже.",
    noteNotUnderstood: "Не удалось понять речь. Напишите ответ в поле ниже.",
    noteVoiceStopped: "Голосовой ввод остановился. Продолжите текстом.",
    noteMicNotStarted: "Браузер не запустил микрофон. Напишите ответ в поле ниже.",
    noteOrderDemo: "Заказ всё ещё демо. Отправьте его менеджеру, чтобы завершить сценарий.",
    noteSentDemo: "Демо-заказ отправлен только внутри этой страницы.",
    noteEnded: "Можно начать новый голосовой или текстовый сценарий.",
    orderDetail: "{order} · нужна проверка менеджера",
    scriptGreeting: "Здравствуйте! На линии колл-центр Adil. Что вы хотели бы заказать?",
    scriptHours: "Да, сегодня мы принимаем заказы до одиннадцати вечера.",
    scriptPayment: "Менеджер назовёт способ оплаты, когда подтвердит заказ.",
    scriptDelivery: "Да, мы доставляем по городу. Назовите, пожалуйста, адрес, и менеджер проверит зону доставки.",
    scriptAskOrder: "Что вы хотели бы заказать?",
    scriptConfirmOrder: "А по заказу у меня записано: {order}. Всё верно?",
    scriptWroteDown: "Хорошо, записал: {order}. Всё верно? Если я ошибся, поправьте меня, пожалуйста.",
    scriptDone: "Хорошо, спасибо! Я записал заказ и отправлю его менеджеру. Он проверит детали и свяжется с вами для подтверждения.",
    scriptFixed: "Понял, исправил: {order}. Теперь всё верно?",
    scriptRedo: "Хорошо, давайте исправим. Назовите, пожалуйста, заказ и адрес ещё раз.",
    scriptAdded: "Добавил это к заказу. Всё верно?"
  }
};

function t(key, params) {
  let value = I18N[lang][key];
  if (value === undefined) value = I18N.en[key];
  if (typeof value !== "string") return value;
  if (params) {
    Object.keys(params).forEach((name) => {
      value = value.split("{" + name + "}").join(String(params[name]));
    });
  }
  return value;
}
function voiceLocale() { return lang === "ru" ? "ru-RU" : "en-US"; }

/* Fictional call log. Every visible string exists in both languages. */
const calls = [
  {
    id: "c01", n: "214", duration: "2:14", statusKey: "review", filter: "review", handoff: false,
    time: { en: "Today, 18:42", ru: "Сегодня, 18:42" },
    reason: { en: "Delivery order", ru: "Заказ с доставкой" },
    order: { en: "2 pizzas · delivery", ru: "2 пиццы · доставка" },
    transcript: {
      en: [
        ["caller", "Good evening, are you still taking orders?"],
        ["agent", "Yes, delivery is open today until 23:00. What would you like to order?"],
        ["caller", "Two pizzas: margarita and mushroom. Delivery to Vishnevaya Street, 8."],
        ["agent", "I wrote down two pizzas and the address Vishnevaya Street, 8. Is that right?"],
        ["caller", "Yes, thank you."],
        ["agent", "I wrote down the details and will send them to the manager to check."]
      ],
      ru: [
        ["caller", "Добрый вечер, вы ещё принимаете заказы?"],
        ["agent", "Да, доставка сегодня открыта до 23:00. Что вы хотели бы заказать?"],
        ["caller", "Две пиццы: маргариту и грибную. Доставка на Вишнёвую улицу, 8."],
        ["agent", "Записал две пиццы и адрес: Вишнёвая улица, 8. Всё верно?"],
        ["caller", "Да, спасибо."],
        ["agent", "Записал детали и отправлю их менеджеру на проверку."]
      ]
    }
  },
  {
    id: "c02", n: "903", duration: "1:08", statusKey: "handed", filter: "handed", handoff: true,
    time: { en: "Today, 17:16", ru: "Сегодня, 17:16" },
    reason: { en: "Delivery question", ru: "Вопрос о доставке" },
    order: { en: "Check the delivery area", ru: "Проверить зону доставки" },
    transcript: {
      en: [
        ["caller", "Do you deliver to the Sovetsky district?"],
        ["agent", "I do not want to give you the wrong area. I will send the address to the manager, and he will check delivery."],
        ["caller", "OK, please call me back."]
      ],
      ru: [
        ["caller", "Вы доставляете в Советский район?"],
        ["agent", "Не хочу назвать неверную зону. Отправлю адрес менеджеру, и он проверит доставку."],
        ["caller", "Хорошо, перезвоните мне, пожалуйста."]
      ]
    }
  },
  {
    id: "c03", n: "671", duration: "0:42", statusKey: "answered", filter: "handed", handoff: true,
    time: { en: "Today, 15:53", ru: "Сегодня, 15:53" },
    reason: { en: "Work hours", ru: "Рабочие часы" },
    order: { en: "Question closed", ru: "Вопрос закрыт" },
    transcript: {
      en: [
        ["caller", "Do you work on Sundays?"],
        ["agent", "Yes, on Sundays we take orders until 22:00."]
      ],
      ru: [
        ["caller", "Вы работаете по воскресеньям?"],
        ["agent", "Да, по воскресеньям мы принимаем заказы до 22:00."]
      ]
    }
  },
  {
    id: "c04", n: "044", duration: "2:31", statusKey: "handed", filter: "handed", handoff: true,
    time: { en: "Fri, 20:57", ru: "пт, 20:57" },
    reason: { en: "Order, line was busy", ru: "Заказ, линия была занята" },
    order: { en: "Pizza · drink", ru: "Пицца · напиток" },
    transcript: {
      en: [
        ["caller", "Can I order a pizza for pickup?"],
        ["agent", "Of course. Which pizza should we make?"],
        ["caller", "A margarita. I will pick it up myself."]
      ],
      ru: [
        ["caller", "Можно заказать пиццу на самовывоз?"],
        ["agent", "Конечно. Какую пиццу приготовить?"],
        ["caller", "Маргариту. Я заберу сам."]
      ]
    }
  },
  {
    id: "c05", n: "562", duration: "0:56", statusKey: "review", filter: "review", handoff: false,
    time: { en: "Fri, 19:34", ru: "пт, 19:34" },
    reason: { en: "Payment question", ru: "Вопрос об оплате" },
    order: { en: "Check the payment method", ru: "Проверить способ оплаты" },
    transcript: {
      en: [
        ["caller", "Can I pay the courier by card?"],
        ["agent", "I will check the payment method for your address and send the question to the manager."]
      ],
      ru: [
        ["caller", "Можно оплатить курьеру картой?"],
        ["agent", "Проверю способ оплаты для вашего адреса и отправлю вопрос менеджеру."]
      ]
    }
  },
  {
    id: "c06", n: "138", duration: "2:07", statusKey: "handed", filter: "handed", handoff: true,
    time: { en: "Thu, 21:12", ru: "чт, 21:12" },
    reason: { en: "Order after the shift", ru: "Заказ после смены" },
    order: { en: "Dinner · delivery", ru: "Ужин · доставка" },
    transcript: {
      en: [
        ["caller", "Can I still order before closing?"],
        ["agent", "Yes, I will write down the order and ask the manager to confirm the details."]
      ],
      ru: [
        ["caller", "Ещё можно заказать перед закрытием?"],
        ["agent", "Да, запишу заказ и попрошу менеджера подтвердить детали."]
      ]
    }
  },
  {
    id: "c07", n: "720", duration: "0:37", statusKey: "review", filter: "review", handoff: false,
    time: { en: "Thu, 18:29", ru: "чт, 18:29" },
    reason: { en: "Could not confirm the address", ru: "Не удалось подтвердить адрес" },
    order: { en: "Needs a callback", ru: "Нужен обратный звонок" },
    transcript: {
      en: [
        ["caller", "I am outside, I will tell you the address now."],
        ["agent", "The line is breaking up. I will ask the manager to call you back."]
      ],
      ru: [
        ["caller", "Я на улице, сейчас назову адрес."],
        ["agent", "Связь прерывается. Попрошу менеджера перезвонить вам."]
      ]
    }
  },
  {
    id: "c08", n: "391", duration: "0:51", statusKey: "answered", filter: "handed", handoff: true,
    time: { en: "Wed, 19:05", ru: "ср, 19:05" },
    reason: { en: "Menu question", ru: "Вопрос о меню" },
    order: { en: "Pizza ingredients", ru: "Состав пиццы" },
    transcript: {
      en: [
        ["caller", "Is there onion in the mushroom pizza?"],
        ["agent", "I need to check the ingredients in the menu. I will send the question to a team member."]
      ],
      ru: [
        ["caller", "В грибной пицце есть лук?"],
        ["agent", "Нужно проверить состав в меню. Отправлю вопрос сотруднику команды."]
      ]
    }
  }
];

const weeklyCalls = [
  { answered: 9, missed: 3 }, { answered: 11, missed: 2 }, { answered: 9, missed: 4 },
  { answered: 13, missed: 2 }, { answered: 14, missed: 3 }, { answered: 16, missed: 4 },
  { answered: 10, missed: 5 }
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
  demoTurns: [],
  demoPhase: "idle", /* idle | speaking | awaiting | listening | completed | sent | ended */
  demoStatusKey: "statusWaiting",
  demoStatusVariant: "idle",
  demoNoteKey: "voiceNoteIdle",
  toastTimer: null
};

const pageNameKeys = { overview: "navOverview", calls: "navCalls", answers: "navAnswers", line: "navLine" };
const statusKeys = { review: "statusReview", handed: "statusHanded", answered: "statusAnswered" };

function icon(name, small) {
  return '<svg class="icon' + (small ? " icon-small" : "") + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function getCall(id) { return calls.find((call) => call.id === id); }
function callStatusText(call) { return t(statusKeys[call.statusKey]); }

function renderChart() {
  const chart = document.querySelector("#weekly-chart");
  if (!chart) return;
  const max = Math.max.apply(null, weeklyCalls.map((item) => item.answered + item.missed));
  const total = weeklyCalls.reduce((sum, item) => sum + item.answered + item.missed, 0);
  const days = t("days");
  chart.setAttribute("aria-label", t("chartAria", { total: total }));
  chart.innerHTML = weeklyCalls.map((item, i) => {
    const answered = ((item.answered / max) * 100).toFixed(2);
    const missed = ((item.missed / max) * 100).toFixed(2);
    const title = t("chartTitle", { day: days[i], total: item.answered + item.missed, missed: item.missed });
    return '<div class="chart-column" style="--bar-i:' + i + '" title="' + escapeHtml(title) + '">' +
      '<div class="chart-bar-track" aria-hidden="true">' +
      '<span class="chart-bar-answered" style="height:' + answered + '%"></span>' +
      '<span class="chart-bar-missed" style="height:' + missed + '%"></span>' +
      '</div><span class="chart-day">' + escapeHtml(days[i]) + "</span></div>";
  }).join("");
}

function statusMarkup(call) {
  const tone = call.statusKey === "review" ? " status-review" : "";
  return '<span class="call-status' + tone + '"><i class="status-dot" aria-hidden="true"></i>' + escapeHtml(callStatusText(call)) + "</span>";
}

function renderCallRows(target, list, isFull) {
  if (!target) return;
  if (!list.length) {
    target.innerHTML = '<div class="call-row-empty">' + escapeHtml(t("noCallsFilter")) + "</div>";
    return;
  }
  target.innerHTML = list.map((call) => {
    const selected = call.id === state.selectedCallId;
    return '<button class="call-row' + (selected ? " is-selected" : "") + '" type="button" data-call-id="' + call.id + '" aria-pressed="' + selected + '">' +
      '<span class="call-person"><strong>' + escapeHtml(t("hiddenNumber", { n: call.n })) + "</strong><span>" + escapeHtml(call.time[lang]) + "</span></span>" +
      '<span class="call-reason">' + escapeHtml(call.reason[lang]) + "<small>" + call.duration + "</small></span>" +
      statusMarkup(call) + "</button>";
  }).join("");
  target.classList.toggle("call-list-full", Boolean(isFull));
}

function renderTranscript(turns) {
  return turns.map((turn) => {
    const agent = turn[0] === "agent";
    const name = agent ? t("operator") : t("customer");
    const mark = agent ? (lang === "ru" ? "О" : "O") : (lang === "ru" ? "К" : "C");
    return '<div class="transcript-turn' + (agent ? " is-agent" : "") + '">' +
      '<span class="speaker-mark" aria-hidden="true">' + mark + "</span>" +
      '<div class="turn-copy"><strong>' + escapeHtml(name) + "</strong><p>" + escapeHtml(turn[1]) + "</p></div></div>";
  }).join("");
}

function renderDetail(target, call) {
  if (!target) return;
  if (!call) {
    target.innerHTML = '<div class="detail-empty">' + icon("phone") + "<strong>" + escapeHtml(t("chooseCall")) + "</strong><p>" + escapeHtml(t("chooseCallText")) + "</p></div>";
    return;
  }
  let summary;
  if (call.statusKey === "review") {
    summary = '<div class="order-summary"><span class="order-check">' + icon("clock") + "</span><div><strong>" + escapeHtml(t("needsCheck")) + "</strong><p>" + escapeHtml(call.order[lang]) + "</p></div></div>";
  } else {
    summary = '<div class="order-summary"><span class="order-check">' + icon("check") + "</span><div><strong>" + escapeHtml(call.order[lang]) + "</strong><p>" + escapeHtml(call.statusKey === "answered" ? t("questionClosed") : t("orderSentTeam")) + "</p></div></div>";
  }
  const action = call.handoff
    ? '<button class="button button-secondary" type="button" disabled aria-disabled="true">' + escapeHtml(t("alreadySent")) + "</button>"
    : '<button class="button button-primary" type="button" data-action="handoff" data-call-id="' + call.id + '">' + escapeHtml(t("sendManager")) + " " + icon("arrow", true) + "</button>";
  target.innerHTML = '<div class="detail-header">' +
    '<div class="detail-headline"><div class="detail-name"><h3>' + escapeHtml(call.reason[lang]) + "</h3><span>" + escapeHtml(t("hiddenNumber", { n: call.n })) + '</span></div><span class="detail-time">' + escapeHtml(call.time[lang]) + "</span></div>" +
    '<div class="detail-meta">' + statusMarkup(call) + '<span class="detail-duration">' + icon("clock", true) + call.duration + "</span></div></div>" +
    '<div class="transcript" aria-label="' + escapeHtml(t("demoTranscriptLabel")) + '">' + renderTranscript(call.transcript[lang]) + "</div>" +
    summary + '<div class="detail-actions">' + action + '<button class="text-action" type="button" data-action="copy-summary" data-call-id="' + call.id + '">' + escapeHtml(t("copyOrder")) + "</button></div>";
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
  if (label) label.textContent = state.lineEnabled ? t("lineOn") : t("lineOff");
  const lineButton = document.querySelector('[data-action="toggle-line"]');
  if (lineButton) {
    lineButton.setAttribute("aria-pressed", String(state.lineEnabled));
    lineButton.setAttribute("aria-label", state.lineEnabled ? t("lineOnLabel") : t("lineOffLabel"));
  }
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
  ":scope > .settings-grid > *"
].join(", ");

function splitWords(el) {
  const tokens = el.textContent.split(/(\s+)/);
  el.textContent = "";
  el.classList.add("rw-wrap");
  let wi = 0;
  tokens.forEach((tok) => {
    if (tok === "") return;
    if (/^\s+$/.test(tok)) { el.appendChild(document.createTextNode(tok)); return; }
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
      if (!el.dataset.split) { splitWords(el); el.dataset.split = "1"; }
      el.classList.add("reveal-head");
    } else {
      el.classList.add("reveal-unit");
    }
  });
  page.classList.remove("is-entering");
  void page.offsetWidth;
  page.classList.add("is-entering");
}

/* Headlines are word-split for the entrance animation; on language switch
   the split must be rebuilt from the new text. */
function resetHeadlineSplits() {
  document.querySelectorAll("h1[data-split]").forEach((el) => {
    delete el.dataset.split;
    el.classList.remove("rw-wrap", "reveal-head");
  });
}

function setView(view) {
  if (!pageNameKeys[view]) return;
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
  if (heading) heading.textContent = t(pageNameKeys[view]);
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

/* ---------- Demo simulator ---------- */
function openDemo() {
  const panel = document.querySelector("#demo-simulator");
  panel.hidden = false;
  panel.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "nearest" });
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
  try { recognition.abort(); } catch (error) { /* already stopped */ }
}

function clearDemoRuntime() {
  state.demoActive = false;
  state.demoAwaitingCustomer = false;
  state.demoVoiceMode = false;
  state.demoSpeechToken += 1;
  stopDemoRecognition();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function setDemoStatus(key, variant) {
  state.demoStatusKey = key;
  state.demoStatusVariant = variant;
  renderDemoStatus();
}
function renderDemoStatus() {
  const status = document.querySelector("#simulator-state");
  if (!status) return;
  const dot = status.querySelector(".status-dot");
  status.querySelector("#simulator-status-copy").textContent = t(state.demoStatusKey);
  status.classList.toggle("is-active", state.demoStatusVariant === "active");
  status.classList.toggle("is-done", state.demoStatusVariant === "done");
  dot.className = "status-dot" + (state.demoStatusVariant === "done" ? " status-dot-green" : state.demoStatusVariant === "idle" ? " status-dot-muted" : "");
}
function setDemoVoiceNote(key) {
  state.demoNoteKey = key;
  document.querySelector("#simulator-voice-note").textContent = t(key);
}

/* Turns are stored as script keys (+ the visitor's own words verbatim) so a
   language switch re-renders the whole transcript in the new language while
   step and order data stay untouched. */
function turnText(turn) {
  if (turn.kind === "caller") return turn.raw;
  return turn.parts.map((part) => t(part.key, part.params)).join(" ");
}
function renderDemoTranscript() {
  const transcript = document.querySelector("#simulator-transcript");
  transcript.innerHTML = "";
  if (!state.demoTurns.length) {
    const placeholder = document.createElement("p");
    placeholder.className = "simulator-placeholder";
    placeholder.textContent = t("simPlaceholder");
    transcript.append(placeholder);
    return;
  }
  state.demoTurns.forEach((turn) => {
    const element = document.createElement("div");
    element.className = "sim-turn" + (turn.kind === "caller" ? " is-customer" : "");
    const who = document.createElement("strong");
    who.textContent = turn.kind === "caller" ? t("you") : t("operator");
    const words = document.createElement("p");
    words.textContent = turnText(turn);
    element.append(who, words);
    transcript.append(element);
  });
  transcript.scrollTop = transcript.scrollHeight;
}
function renderDemoOrderDetail() {
  const detail = document.querySelector("#simulator-order-detail");
  if (detail) detail.textContent = state.demoOrder ? t("orderDetail", { order: state.demoOrder }) : t("needsCheck");
}

function finishDemoSpeech(token) {
  if (token !== state.demoSpeechToken || !state.demoActive) return;
  const input = document.querySelector("#simulator-reply");
  if (state.demoCompleted) {
    state.demoPhase = "completed";
    state.demoAwaitingCustomer = false;
    input.disabled = true;
    document.querySelector("#simulator-order").hidden = false;
    document.querySelector("#send-sim-lead").hidden = false;
    renderDemoOrderDetail();
    setDemoStatus("stOrderCollected", "done");
    setDemoVoiceNote("noteOrderDemo");
    return;
  }
  state.demoAwaitingCustomer = true;
  input.disabled = false;
  if (state.demoVoiceMode) {
    startDemoListening();
  } else {
    state.demoPhase = "awaiting";
    setDemoStatus("stYourReply", "active");
    setDemoVoiceNote("noteWriteReply");
  }
}

/* Speak one operator line: shown and spoken text are the same, in the
   selected language, with a voice filtered to that language. */
function speakDemo(parts) {
  state.demoTurns.push({ kind: "agent", parts: parts });
  renderDemoTranscript();
  state.demoPhase = "speaking";
  state.demoAwaitingCustomer = false;
  document.querySelector("#simulator-reply").disabled = true;
  setDemoStatus("stSpeaking", "active");
  const message = parts.map((part) => t(part.key, part.params)).join(" ");
  const token = ++state.demoSpeechToken;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    setDemoVoiceNote("noteNoVoiceOut");
    finishDemoSpeech(token);
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(message);
  utterance.lang = voiceLocale();
  utterance.rate = 0.96;
  utterance.pitch = 1.02;
  utterance.volume = 1;
  const voice = getPreferredVoice();
  if (voice) utterance.voice = voice;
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

function getPreferredVoice() {
  const locale = voiceLocale().toLowerCase();
  const prefix = lang;
  const voices = window.speechSynthesis.getVoices()
    .filter((voice) => voice.lang && voice.lang.toLowerCase().replace("_", "-").indexOf(prefix) === 0)
    .map((voice) => {
      const name = voice.name.toLowerCase();
      const quality = /natural|neural|premium|enhanced|online/.test(name) ? 4 : 0;
      const provider = /microsoft|google|apple/.test(name) ? 2 : 0;
      const exact = voice.lang.toLowerCase().replace("_", "-") === locale ? 2 : 0;
      return { voice: voice, score: quality + provider + exact + (voice.default ? 1 : 0) };
    })
    .sort((first, second) => second.score - first.score);
  return voices.length ? voices[0].voice : null;
}

function voiceRecognitionConstructor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function voiceFallback(statusKey, noteKey) {
  state.demoVoiceMode = false;
  state.demoAwaitingCustomer = true;
  state.demoPhase = "awaiting";
  document.querySelector("#simulator-reply").disabled = false;
  setDemoStatus(statusKey, "active");
  setDemoVoiceNote(noteKey);
}

function startDemoListening() {
  const Recognition = voiceRecognitionConstructor();
  if (!state.demoActive || !state.demoVoiceMode || !Recognition) return;
  const recognition = new Recognition();
  recognition.lang = voiceLocale();
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  state.demoRecognition = recognition;
  state.demoAwaitingCustomer = true;
  state.demoPhase = "listening";
  document.querySelector("#simulator-reply").disabled = false;
  setDemoStatus("stSayReply", "active");
  setDemoVoiceNote("noteListening");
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
    voiceFallback(event.error === "no-speech" ? "stNotHeard" : "stVoiceUnavailable", "noteNotUnderstood");
  };
  recognition.onend = () => {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    if (!state.demoActive || !state.demoAwaitingCustomer) return;
    voiceFallback("stNotHeard", "noteVoiceStopped");
  };
  try {
    recognition.start();
  } catch (error) {
    if (state.demoRecognition !== recognition) return;
    state.demoRecognition = null;
    voiceFallback("stVoiceUnavailable", "noteMicNotStarted");
  }
}

function resetDemoPanel() {
  state.demoTurns = [];
  state.demoPhase = "idle";
  state.demoCompleted = false;
  state.demoStep = 0;
  state.demoOrder = "";
  renderDemoTranscript();
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply").value = "";
  document.querySelector("#simulator-reply").disabled = false;
  document.querySelector("#simulator-order").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  setDemoStatus("statusWaiting", "idle");
  setDemoVoiceNote("voiceNoteIdle");
}

function closeDemo() {
  clearDemoRuntime();
  resetDemoPanel();
  document.querySelector("#demo-simulator").hidden = true;
}

function primeDemoVoice(Recognition) {
  const recognition = new Recognition();
  recognition.lang = voiceLocale();
  state.demoRecognition = recognition;
  let resolved = false;
  const fallback = () => {
    if (resolved) return;
    resolved = true;
    if (state.demoRecognition === recognition) state.demoRecognition = null;
    state.demoVoiceMode = false;
    setDemoVoiceNote("noteMicFailed");
    speakDemo([{ key: "scriptGreeting" }]);
  };
  recognition.onstart = () => {
    if (resolved) return;
    resolved = true;
    state.demoRecognition = null;
    state.demoVoiceMode = true;
    try { recognition.stop(); } catch (error) { /* already ended */ }
    setDemoVoiceNote("noteMicReady");
    speakDemo([{ key: "scriptGreeting" }]);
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
  state.demoTurns = [];
  state.demoVoiceMode = mode === "voice";
  renderDemoTranscript();
  document.querySelector("#simulator-order").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = true;
  document.querySelector("#simulator-reply-form").hidden = false;
  document.querySelector("#simulator-reply").value = "";
  document.querySelector("#simulator-reply").disabled = true;
  document.querySelector("#end-demo").hidden = false;
  setDemoStatus(mode === "voice" ? "stConnectingMic" : "stStarting", "active");
  if (mode === "voice") {
    const Recognition = voiceRecognitionConstructor();
    if (Recognition) {
      primeDemoVoice(Recognition);
    } else {
      state.demoVoiceMode = false;
      setDemoVoiceNote("noteNoRecognition");
      speakDemo([{ key: "scriptGreeting" }]);
    }
    return;
  }
  setDemoVoiceNote("noteTextMode");
  speakDemo([{ key: "scriptGreeting" }]);
}

/* Intent patterns accept both languages; the operator always answers in
   the selected UI language. */
const RE_HOURS = /(open|working|hours|what time|schedule|close|closing|открыт|работа|час|скольк|закры|график|расписан)/i;
const RE_PAYMENT = /(pay|payment|card|cash|оплат|плат|карт|наличн)/i;
const RE_DELIVERY = /(deliver|delivery|how long|достав|привез|курьер|зон)/i;
const RE_YES = /^(yes|correct|right|ok|okay|confirm|that is right|that's right|да|верно|правильно|ок|подтверждаю|всё верно|все верно|хорошо)(?:[,.! ]|$)/i;
const RE_NO = /^(no|wrong|incorrect|correction|нет|неверно|неправильно|ошибка|исправ\w*)(?:[,.! ]|$)/i;
const RE_NO_PREFIX = /^(no|wrong|incorrect|correction|нет|неверно|неправильно|ошибка|исправ\w*)[,.! ]*/i;

function handleDemoReply(message) {
  const reply = message.trim().slice(0, 240);
  if (!state.demoActive || state.demoCompleted || !reply) return;
  state.demoTurns.push({ kind: "caller", raw: reply });
  renderDemoTranscript();
  const normalized = reply.toLocaleLowerCase(voiceLocale());
  const isHours = RE_HOURS.test(normalized);
  const isPayment = RE_PAYMENT.test(normalized);
  const isDelivery = RE_DELIVERY.test(normalized);
  if (isHours || isPayment || isDelivery) {
    const answerKey = isHours ? "scriptHours" : isPayment ? "scriptPayment" : "scriptDelivery";
    const followUp = state.demoStep === 1
      ? { key: "scriptConfirmOrder", params: { order: state.demoOrder } }
      : { key: "scriptAskOrder" };
    speakDemo([{ key: answerKey }, followUp]);
    return;
  }
  if (state.demoStep === 0) {
    state.demoOrder = reply;
    state.demoStep = 1;
    speakDemo([{ key: "scriptWroteDown", params: { order: reply } }]);
    return;
  }
  if (RE_YES.test(normalized)) {
    state.demoCompleted = true;
    renderDemoOrderDetail();
    speakDemo([{ key: "scriptDone" }]);
    return;
  }
  if (RE_NO.test(normalized)) {
    const correction = reply.replace(RE_NO_PREFIX, "").trim();
    if (correction) {
      state.demoOrder = correction;
      speakDemo([{ key: "scriptFixed", params: { order: correction } }]);
    } else {
      state.demoOrder = "";
      state.demoStep = 0;
      speakDemo([{ key: "scriptRedo" }]);
    }
    return;
  }
  state.demoOrder += ". " + reply;
  speakDemo([{ key: "scriptAdded" }]);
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
  call.statusKey = "handed";
  call.filter = "handed";
  state.selectedCallId = id;
  renderCalls();
  showToast(t("toastHandoff"));
}

function handoffSimulatedLead() {
  clearDemoRuntime();
  state.demoPhase = "sent";
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  setDemoStatus("stSentDemo", "done");
  setDemoVoiceNote("noteSentDemo");
  showToast(t("toastSimSent"));
}

function endDemo() {
  clearDemoRuntime();
  state.demoPhase = "ended";
  document.querySelector("#simulator-start-actions").hidden = false;
  document.querySelector("#simulator-reply-form").hidden = true;
  document.querySelector("#end-demo").hidden = true;
  document.querySelector("#send-sim-lead").hidden = true;
  document.querySelector("#simulator-reply").disabled = false;
  setDemoStatus("stEnded", "done");
  setDemoVoiceNote("noteEnded");
}

function closeMobileMenu() {
  const sidebar = document.querySelector("#sidebar");
  const toggle = document.querySelector("#menu-toggle");
  const backdrop = document.querySelector("#mobile-backdrop");
  sidebar.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", t("openMenu"));
  backdrop.hidden = true;
}

function toggleMobileMenu() {
  const sidebar = document.querySelector("#sidebar");
  const toggle = document.querySelector("#menu-toggle");
  const backdrop = document.querySelector("#mobile-backdrop");
  const open = !sidebar.classList.contains("is-open");
  sidebar.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? t("closeMenu") : t("openMenu"));
  backdrop.hidden = !open;
}

function copySummary(id) {
  const call = getCall(id);
  if (!call) return;
  const text = call.reason[lang] + ". " + call.order[lang] + ". " + t("copyStatus", { status: callStatusText(call) });
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast(t("toastCopied")),
      () => showToast(text)
    );
  } else {
    showToast(text);
  }
}

/* ---------- Language ---------- */
function applyLanguage() {
  document.documentElement.lang = lang;
  document.title = t("docTitle");
  const meta = document.querySelector("#meta-description");
  if (meta) meta.setAttribute("content", t("docDescription"));
  resetHeadlineSplits();
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder)); });
  document.querySelectorAll(".lang-button").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const menuToggle = document.querySelector("#menu-toggle");
  if (menuToggle) {
    const open = document.querySelector("#sidebar").classList.contains("is-open");
    menuToggle.setAttribute("aria-label", open ? t("closeMenu") : t("openMenu"));
  }
  const heading = document.querySelector("#breadcrumb-current");
  if (heading) heading.textContent = t(pageNameKeys[state.activeView]);
  renderChart();
  renderCalls();
  renderLineState();
  renderDemoTranscript();
  renderDemoStatus();
  document.querySelector("#simulator-voice-note").textContent = t(state.demoNoteKey);
  renderDemoOrderDetail();
}

function setLanguage(next) {
  if (next !== "en" && next !== "ru") return;
  if (next === lang) return;
  /* Cancel any ongoing speech/recognition in the old language; scenario
     state (step, order, turns, phase) is preserved and re-rendered. */
  const wasSpeaking = state.demoPhase === "speaking";
  const wasListening = state.demoPhase === "listening";
  state.demoSpeechToken += 1;
  stopDemoRecognition();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  lang = next;
  try { window.localStorage.setItem(LANG_KEY, lang); } catch (error) { /* ignore */ }
  applyLanguage();
  if (state.demoActive && wasSpeaking) {
    /* The interrupted line is already in the transcript in the new
       language; move to the reply step instead of a dead end. */
    finishDemoSpeech(state.demoSpeechToken);
  } else if (state.demoActive && wasListening && state.demoVoiceMode) {
    startDemoListening();
  }
}

/* ---------- Events ---------- */
document.addEventListener("click", (event) => {
  const langButton = event.target.closest(".lang-button");
  if (langButton) { setLanguage(langButton.dataset.lang); return; }
  const nav = event.target.closest("[data-view]");
  if (nav) { setView(nav.dataset.view); return; }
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
    showToast(t("toastSetting"));
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  switch (action.dataset.action) {
    case "open-demo": openDemo(); break;
    case "close-demo": closeDemo(); break;
    case "start-demo": startDemo("voice"); break;
    case "start-text-demo": startDemo("text"); break;
    case "end-demo": endDemo(); break;
    case "send-sim-lead": handoffSimulatedLead(); break;
    case "show-unanswered":
      state.callFilter = "review";
      document.querySelectorAll("[data-call-filter]").forEach((button) => button.classList.toggle("is-selected", button.dataset.callFilter === "review"));
      setView("calls");
      renderCallRows(document.querySelector("#all-call-list"), filteredCalls(), true);
      break;
    case "handoff": handoffCall(action.dataset.callId); break;
    case "copy-summary": copySummary(action.dataset.callId); break;
    case "toggle-line":
      state.lineEnabled = !state.lineEnabled;
      renderLineState();
      showToast(state.lineEnabled ? t("toastLineOn") : t("toastLineOff"));
      break;
    case "save-settings": showToast(t("toastSaved")); break;
    case "profile": showToast(t("toastProfile")); break;
  }
});

document.querySelector("#menu-toggle").addEventListener("click", toggleMobileMenu);
document.querySelector("#mobile-backdrop").addEventListener("click", closeMobileMenu);
document.querySelector("#simulator-reply-form").addEventListener("submit", submitDemoReply);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileMenu();
});
if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
  window.speechSynthesis.addEventListener("voiceschanged", () => { /* voices picked fresh at speak time */ });
}

applyLanguage();
animateView(document.querySelector('[data-page="overview"]'));
