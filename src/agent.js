// Ammnesia Studio Voice Agent — original rule-based studio assistant.
// No external AI key required: deterministic, testable, honest about limits.

const MENU = "I can score a video hook, build a video brief, or run a website bug checklist. Which one?";

function scoreHook(text) {
  const t = String(text || "").trim();
  let score = 4;
  const notes = [];
  if (/\d/.test(t)) { score += 2; notes.push("a concrete number"); }
  if (t.length > 0 && t.length <= 70) { score += 1; notes.push("short enough for three seconds"); }
  if (/\b(but|never|nobody|stop|secret|mistake|wrong|lost|alone)\b/i.test(t)) { score += 2; notes.push("real tension"); }
  if (/\?$/.test(t)) { score += 1; notes.push("an easy question"); }
  score = Math.min(10, score);
  const why = notes.length ? `It has ${notes.join(", ")}.` : "It needs a number, tension, or a question.";
  return `Hook score: ${score} out of 10. ${why} Say another hook, or say menu.`;
}

function brief(text) {
  const topic = String(text || "a lonely kitten finds a friend").trim();
  return `Brief ready. Topic: ${topic}. Open on the loneliest frame, hold three seconds, then one warm turning point, end on a question viewers can answer. Vertical nine sixteen, no dialogue, big English text. Say menu for more.`;
}

function bugChecklist() {
  return "Bug checklist: check broken links, security headers, TLS expiry, page speed, and image alt text. Only scan sites you own or have written permission for. Say menu for more.";
}

export function reply(input, state = {}) {
  const text = String(input || "").trim();
  const lower = text.toLowerCase();
  if (!text || /^(hi|hello|hey|start|menu)\b/.test(lower)) {
    return { text: `Welcome to Ammnesia Studio. ${MENU}`, state: { step: "menu" } };
  }
  if (state.step === "hook") return { text: scoreHook(text), state: { step: "menu" } };
  if (state.step === "brief") return { text: brief(text), state: { step: "menu" } };
  if (/hook|score/.test(lower)) return { text: "Say your hook exactly as viewers would read it.", state: { step: "hook" } };
  if (/brief|video|story/.test(lower)) return { text: "What is the video about, in one sentence?", state: { step: "brief" } };
  if (/bug|website|checklist/.test(lower)) return { text: bugChecklist(), state: { step: "menu" } };
  if (/viral|guarantee|promise/.test(lower)) return { text: "I cannot guarantee viral results or income. I can improve the hook and retention. " + MENU, state: { step: "menu" } };
  if (/pay|buy|order|post for me/.test(lower)) return { text: "I cannot take payments or post for you. I only advise by voice. " + MENU, state: { step: "menu" } };
  if (/bye|goodbye|hang up/.test(lower)) return { text: "Goodbye, and good luck with the next episode.", state: { step: "end" }, end: true };
  return { text: `I did not catch that. ${MENU}`, state: { step: "menu" } };
}
