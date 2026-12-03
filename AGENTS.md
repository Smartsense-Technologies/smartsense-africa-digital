# Agent rules

- Demo pages: each /demo/<slug> is one entry in src/pages/demos/demoConfig.ts; never change other entries when adding one. Why: each demo destination must stay independent.
- Conversational agent demos (config `agent`) use AgentDemo.tsx with an explicit launch button and no auto-redirect. Why: visitors must read the AI disclaimer before launching.
