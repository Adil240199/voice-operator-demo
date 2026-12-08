# «На линии» — решения и проверка

Владелец: не назначен · Старт: 2026-12-05

## Решения

- Стек демо: HTML/CSS/JavaScript без зависимостей и backend; голос использует встроенные API браузера. Ограничения для посетителя записаны в README.md.
- Поиск 2026-12-05: [QuickVoice](https://github.com/allgpt-co/QuickVoice) и [VoiceDesk](https://github.com/opentoolsorg/voicedesk) подходят как архитектурные ориентиры, но избыточны для статического прототипа. Код не копируем.
- Для первой живой пробы оставить существующий номер и подключать управляемого агента только при занятости, неответе или после закрытия; предусмотреть перевод человеку.

## Бесплатная публикация демо (2026-12-06)

- Рекомендация: Render Static Site Free. Подходит для HTML/CSS/JS, выдаёт HTTPS-адрес, обновляется после push и не засыпает. Не выбирать Render Web Service и не ставить UptimeRobot; смотреть лимиты трафика и сборок. [Render: static sites](https://render.com/docs/static-sites), [free plan](https://render.com/docs/free), [spin-down](https://render.com/tutorials/web-service-vs-static-site/static-sites).
- Vercel Hobby ограничен личным некоммерческим использованием; GitHub Pages не разрешён для бесплатного хостинга сайта, который ведёт коммерческую деятельность или предоставляет SaaS. Для демо потенциальным покупателям их бесплатные планы не рекомендую. [Vercel: fair use](https://vercel.com/docs/limits/fair-use-guidelines), [GitHub Pages: limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- Точные настройки Render и шаги публикации находятся в `docs/owner-todo`. Публиковать только собранные HTML/CSS/JS-файлы, а не проектные документы.

## Бюджет живого пилота

- Ограничение для первой пробы: одна линия, 14 дней, до 200 минут AI-разговора; резерв около $30 на голосовой сервис, телефонию считать отдельно.
- Пример Vapi с Deepgram, OpenAI и ElevenLabs: $16–26 за 200 минут до тарифа действующего оператора. Пример Retell при $0.15/мин: около $30 за 200 минут. [Vapi pricing](https://vapi.ai/pricing), [Vapi cost guide](https://docs.vapi.ai/assistants/model-intelligence/understanding-cost), [Retell pricing](https://www.retellai.com/pricing).
- Чешский Twilio Toll-Free обошёлся бы в $98.46 за 200 входящих минут с учётом $35/мес. и $0.3173/мин; это не минимальный маршрут. [Twilio Czech voice pricing](https://www.twilio.com/en-us/voice/pricing/cz).
- На пробе измерять задержку первой реплики, сбросы до ответа, завершение разговора, точность заказа по проверке менеджера и стоимость пригодной заявки.

## Статус и следующий шаг

- Публичная публикация и живой телефонный пилот ждут действий владельца из `docs/owner-todo`.
