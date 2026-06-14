# React AI Prompt Lab

React prototype for experimenting with AI prompts. It generates prompt variants from topic, audience, and tone inputs, then scores the prompt against practical prompt-engineering checks.

## Stack

- React
- TypeScript
- Vite
- Lightweight prompt scoring heuristics

## Features

- Prompt template switching
- Editable topic and audience variables
- Prompt quality score
- Checklist for role clarity, context depth, output format, and constraints
- Copy-to-clipboard interaction

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite.

## Next steps

- Add LLM evaluation with OpenAI structured outputs
- Store prompt experiments in local storage or Postgres
- Add A/B comparison mode
- Export prompt packs as JSON
