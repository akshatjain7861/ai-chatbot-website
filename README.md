# AI Chatbot Website

A polished Next.js chatbot with a server-side OpenAI integration.

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Add your API key to `.env.local`, then open `http://localhost:3000`.

## Deploy

Import this repository into Vercel and add `OPENAI_API_KEY` and `OPENAI_MODEL` as environment variables. The API key is never exposed to the browser.
