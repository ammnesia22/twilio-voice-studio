# Ammnesia Studio Voice Agent

A real-time phone assistant for a one-person AI content studio, built for the Twilio Voice AI Hackathon (Track 1: The Voice AI Agent). Call the number and, hands-free, score a video hook, get a 30-second video brief, or run a website bug checklist.

## Why

Solo creators think of hooks while walking, cooking, or holding a phone camera. This agent turns a phone call into a studio desk: deterministic, honest about its limits (no viral guarantees, no payments, no posting), and usable without any AI API key.

## How it works

- `src/agent.js` — original rule-based dialogue engine with session state (menu → hook/brief/bug flows).
- `src/server.js` — zero-dependency Node server.
  - `POST /voice` returns TwiML `<Gather input="speech">` for trial accounts.
  - `GET /relay-twiml` returns Conversation Relay TwiML for upgraded accounts (promo credit).
  - `GET /health` returns JSON status.

## Run locally

```bash
npm test
npm start
curl localhost:8080/health
curl -X POST localhost:8080/voice -d "CallSid=demo&SpeechResult=score my hook"
```

## Connect Twilio

1. Create a free Twilio trial (no credit card) and request the hackathon promo code before Jan 22, 2027 12:00 PT.
2. Deploy this server to any public HTTPS host.
3. Point a Twilio phone number's voice webhook to `https://your-host/voice` (trial) or use the Conversation Relay TwiML from `/relay-twiml` after upgrading with promo credit.
4. Call the number and say "score my hook".

## Limits (honest)

Rule-based v1: no LLM, English only, sessions in memory. It advises; it never takes payments, posts content, guarantees results, or scans third-party sites.

## License

MIT. Built with AI assistance, disclosed per hackathon rules.
