import http from "node:http";
import { reply } from "./agent.js";

const port = process.env.PORT || 8080;
const sessions = new Map();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function twiml(text, end) {
  const say = `<Say voice="Polly.Joanna">${esc(text)}</Say>`;
  if (end) return `<?xml version="1.0" encoding="UTF-8"?><Response>${say}<Hangup/></Response>`;
  return `<?xml version="1.0" encoding="UTF-8"?><Response><Gather input="speech" action="/voice" method="POST" speechTimeout="auto" language="en-US">${say}</Gather><Redirect method="POST">/voice</Redirect></Response>`;
}

// Conversation Relay TwiML (requires upgraded account / promo credit).
function relayTwiml(host) {
  return `<?xml version="1.0" encoding="UTF-8"?><Response><Connect><ConversationRelay url="wss://${host}/relay" welcomeGreeting="Welcome to Ammnesia Studio. I can score a hook, build a brief, or run a bug checklist." /></Connect></Response>`;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/health") { res.writeHead(200, {"content-type":"application/json"}); return res.end(JSON.stringify({ok:true, agent:"ammnesia-studio-voice"})); }
  if (url.pathname === "/relay-twiml") { res.writeHead(200, {"content-type":"text/xml"}); return res.end(relayTwiml(req.headers.host)); }
  if (url.pathname === "/voice") {
    let body = "";
    req.on("data", (c) => body += c);
    req.on("end", () => {
      const params = new URLSearchParams(body);
      const sid = params.get("CallSid") || "local";
      const speech = params.get("SpeechResult") || "";
      const state = sessions.get(sid) || {};
      const out = reply(speech, state);
      sessions.set(sid, out.state);
      res.writeHead(200, {"content-type":"text/xml"});
      res.end(twiml(out.text, out.end));
    });
    return;
  }
  res.writeHead(404); res.end("not found");
});

if (import.meta.url === `file://${process.argv[1]}`) server.listen(port, () => console.log(`voice agent on ${port}`));
export { server, twiml, relayTwiml };
