// SIS driver for the cursor-talk-to-figma WebSocket relay.
// Speaks the same protocol as the upstream MCP server (dist/server.js),
// but as a standalone Node client so no MCP registration is needed.
//
// Usage:
//   node driver.mjs <channel> '<single-command-json>'
//   node driver.mjs <channel> < commands.jsonl      (one JSON object per line)
//
// Command object: {"command": "create_frame", "params": {...}}
// Prints one JSON result per line: {"i":0,"ok":true,"result":{...}} or {"i":0,"ok":false,"error":"..."}

const channel = process.argv[2] || "sis";
const codeIdx = process.argv.indexOf("--code");
const inline = codeIdx === -1 ? process.argv[3] : undefined;
const codeFile = codeIdx !== -1 ? process.argv[codeIdx + 1] : undefined;
const PORT = 3055;

import { readFileSync } from "node:fs";

const commands = codeFile
  ? [{ command: "run_plugin_api", params: { code: readFileSync(codeFile, "utf8") }, timeoutMs: 300000 }]
  : inline
  ? [JSON.parse(inline)]
  : readFileSync(0, "utf8")
      .split("\n")
      .filter((l) => l.trim() && !l.trim().startsWith("//"))
      .map((l) => JSON.parse(l));

const ws = new WebSocket(`ws://localhost:${PORT}`);
let joined = false;
let pending = new Map(); // id -> {resolve, reject, timer}
let queue = commands;
let idx = 0;

function send(obj) {
  ws.send(JSON.stringify(obj));
}

function call(command, params, timeoutMs = 60000) {
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    const timer = setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id);
        reject(new Error(`timeout after ${timeoutMs}ms: ${command}`));
      }
    }, timeoutMs);
    send({
      id,
      type: "message",
      channel,
      message: { id, command, params: { ...(params || {}), commandId: id } },
    });
  });
}

async function runQueue() {
  for (const cmd of queue) {
    const i = idx++;
    try {
      const result = await call(cmd.command, cmd.params, cmd.timeoutMs);
      console.log(JSON.stringify({ i, ok: true, command: cmd.command, result }));
    } catch (e) {
      console.log(JSON.stringify({ i, ok: false, command: cmd.command, error: String(e.message || e) }));
    }
  }
  ws.close();
  process.exit(0);
}

ws.onopen = () => {
  send({ id: "join-1", type: "join", channel });
};

ws.onmessage = (event) => {
  let data;
  try {
    data = JSON.parse(event.data);
  } catch {
    return;
  }
  if (data.type === "system") {
    const msg = typeof data.message === "string" ? data.message : JSON.stringify(data.message);
    if (msg && msg.includes("Connected to channel") && data.message?.result) {
      joined = true;
      if (!started) { started = true; runQueue(); }
    }
    return;
  }
  if (data.type === "broadcast" && data.message) {
    const m = data.message;
    const id = m.id;
    if (id && pending.has(id)) {
      const { resolve, reject, timer } = pending.get(id);
      clearTimeout(timer);
      pending.delete(id);
      if (m.error !== undefined) reject(new Error(m.error));
      else resolve(m.result);
    }
    return;
  }
};

let started = false;
ws.onerror = (e) => {
  console.error(JSON.stringify({ fatal: "websocket error", detail: String(e.message || e) }));
  process.exit(2);
};
ws.onclose = () => {
  if (!started) {
    console.error(JSON.stringify({ fatal: "connection closed before queue ran", joined }));
    process.exit(3);
  }
};
