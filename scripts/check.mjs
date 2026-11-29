import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const SERVER = "https://api.selkorahoitus.fi/mcp/applicant";
const root = new URL("..", import.meta.url).pathname;
const failures = [];
const fail = (message) => failures.push(message);
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));

const marketplace = json(".claude-plugin/marketplace.json");
for (const entry of marketplace.plugins) {
  const dir = entry.source.replace(/^\.\//, "");
  const manifest = json(join(dir, ".claude-plugin/plugin.json"));
  if (manifest.name !== entry.name) fail(`${dir}: manifest name ${manifest.name} differs from marketplace entry ${entry.name}`);
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version ?? "")) fail(`${dir}: version must be x.y.z`);

  const servers = json(join(dir, ".mcp.json")).mcpServers;
  for (const [name, server] of Object.entries(servers)) {
    if (server.type !== "http" || server.url !== SERVER) fail(`${dir}/.mcp.json: server ${name} must be http at ${SERVER}`);
  }

  for (const forbidden of ["hooks", "bin", "commands", "scripts", "agents"]) {
    if (existsSync(join(root, dir, forbidden))) fail(`${dir}/${forbidden}: the plugin ships no executable or agent code`);
  }

  const skillsDir = join(root, dir, "skills");
  for (const skill of readdirSync(skillsDir)) {
    if (!statSync(join(skillsDir, skill)).isDirectory()) continue;
    const text = readFileSync(join(skillsDir, skill, "SKILL.md"), "utf8");
    const front = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!front) fail(`${skill}: SKILL.md has no frontmatter`);
    else {
      if (!new RegExp(`^name: ${skill}$`, "m").test(front[1])) fail(`${skill}: frontmatter name must equal the folder name`);
      if (!/^description: .{20,}$/m.test(front[1])) fail(`${skill}: frontmatter needs a description`);
    }
    const codex = readFileSync(join(skillsDir, skill, "agents/openai.yaml"), "utf8");
    if (!codex.includes(`url: "${SERVER}"`)) fail(`${skill}: agents/openai.yaml must name ${SERVER}`);
    for (const url of text.match(/https:\/\/[^\s)]+/g) ?? []) {
      if (!/^https:\/\/(www|api|docs)\.selkorahoitus\.fi(\/|$)/.test(url)) fail(`${skill}: unexpected URL ${url}`);
    }
  }
}

if (failures.length) {
  for (const message of failures) console.error(`FAIL ${message}`);
  process.exit(1);
}
console.log("check passed");
