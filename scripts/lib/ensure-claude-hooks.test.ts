import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

test("merges tmux hooks without replacing user settings or duplicating commands", () => {
  const dir = mkdtempSync(join(tmpdir(), "iflow-claude-hooks-"));
  try {
    const path = join(dir, "settings.json");
    const plugin = join(dir, "plugin");
    const custom = { matcher: "Bash", hooks: [{ type: "command", command: "echo user-hook", timeout: 7 }] };
    const managed = (event: string) => ({ type: "command", command: `${plugin}/hooks/better-hook.sh ${event}` });
    const stop = { hooks: [{ ...managed("Stop"), timeout: 15 }] };
    writeFileSync(path, JSON.stringify({ model: "test", hooks: { SessionStart: [custom], PreToolUse: [custom], Stop: [stop] } }));
    const run = () => execFileSync(process.execPath, [join(import.meta.dir, "ensure-claude-hooks.ts"), path, plugin]);

    run();
    const first = readFileSync(path, "utf8");
    expect(JSON.parse(first)).toEqual({ model: "test", hooks: {
      SessionStart: [custom], PreToolUse: [custom, { hooks: [managed("PreToolUse")] }],
      Stop: [stop], UserPromptSubmit: [{ hooks: [managed("UserPromptSubmit")] }],
      Notification: [{ hooks: [managed("Notification")] }],
    } });
    run();
    expect(readFileSync(path, "utf8")).toBe(first);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
