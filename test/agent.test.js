import test from "node:test";
import assert from "node:assert/strict";
import { reply } from "../src/agent.js";
import { twiml, relayTwiml } from "../src/server.js";

test("menu", () => assert.match(reply("hello").text, /score a video hook/));
test("hook flow scores numbers", () => {
  const ask = reply("score my hook");
  assert.equal(ask.state.step, "hook");
  assert.match(reply("16 months old, and nobody held him?", ask.state).text, /Hook score: (8|9|10)/);
});
test("brief flow", () => assert.match(reply("a kitten in the rain", reply("video brief").state).text, /Brief ready/));
test("bug checklist permission", () => assert.match(reply("bug checklist").text, /written permission/));
test("honest limits", () => assert.match(reply("guarantee viral").text, /cannot guarantee/));
test("twiml gather and relay", () => {
  assert.match(twiml("hi", false), /Gather input="speech"/);
  assert.match(relayTwiml("example.com"), /ConversationRelay/);
});
