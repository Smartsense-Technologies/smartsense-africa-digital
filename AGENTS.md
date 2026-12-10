# Agent rules

- Demo pages: each /demo/<slug> is one entry in src/pages/demos/demoConfig.ts; never change other entries when adding one. Why: each demo destination must stay independent.
- Conversational agent demos (config `agent`) use AgentDemo.tsx with an explicit launch button and no auto-redirect. Why: visitors must read the AI disclaimer before launching.
- Bilingual language-testing demos (config `languageTest`) use LanguageTestDemo.tsx: launch link opens in a new tab, no auto-redirect, no QR, no data collection. Why: testers arrive from WhatsApp and must read the AI disclosure first.
- A demo with `linkPreview` gets a static dist/demo/<slug>.html from the plugin in vite.config.ts; do not hand-write per-route HTML. Why: preview crawlers do not run scripts and GitHub Pages serves unknown routes as 404.
