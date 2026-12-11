# "On the Line" — decisions and checks

Owner: not assigned · Start: 2026-12-05

## Decisions

- Demo stack: HTML/CSS/JavaScript with no tools and no backend; voice uses the built-in browser APIs. Limits for visitors are in README.md.
- Search 2026-12-05: [QuickVoice](https://github.com/allgpt-co/QuickVoice) and [VoiceDesk](https://github.com/opentoolsorg/voicedesk) work as design guides, but are too big for a static prototype. We do not copy their code.
- For the first live test, keep the current number and connect a managed agent only when busy, with no answer, or after closing; plan a handoff to a person.

## Free demo publishing (2026-12-06)

- Advice: Render Static Site Free. It fits HTML/CSS/JS, gives an HTTPS address, updates after a push, and does not sleep. Do not choose Render Web Service and do not add UptimeRobot; watch the traffic and build limits. [Render: static sites](https://render.com/docs/static-sites), [free plan](https://render.com/docs/free), [spin-down](https://render.com/tutorials/web-service-vs-static-site/static-sites).
- Vercel Hobby is limited to personal non-business use; GitHub Pages does not allow free hosting for a site that runs a business or offers SaaS. For a demo to possible buyers, I do not advise their free plans. [Vercel: fair use](https://vercel.com/docs/limits/fair-use-guidelines), [GitHub Pages: limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- The exact Render settings and publish steps are in `docs/owner-todo`. Publish only the built HTML/CSS/JS files, not the project documents.

## Live pilot budget

- Limit for the first test: one line, 14 days, up to 200 minutes of AI talk; keep about $30 for the voice service, count phone costs apart.
- Example Vapi with Deepgram, OpenAI, and ElevenLabs: $16–26 for 200 minutes before the phone operator's price. Example Retell at $0.15/min: about $30 for 200 minutes. [Vapi pricing](https://vapi.ai/pricing), [Vapi cost guide](https://docs.vapi.ai/assistants/model-intelligence/understanding-cost), [Retell pricing](https://www.retellai.com/pricing).
- A Czech Twilio Toll-Free number would cost $98.46 for 200 incoming minutes, with $35/month and $0.3173/min; this is not the cheapest route. [Twilio Czech voice pricing](https://www.twilio.com/en-us/voice/pricing/cz).
- In the test, measure the delay before the first line, calls that end before an answer, finished calls, order accuracy checked by the manager, and the cost of a usable order.

## Status and next step

- Public publishing and a live phone pilot wait for the owner actions in `docs/owner-todo`.
