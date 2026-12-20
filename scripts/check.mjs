import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const SERVER = "https://api.selkorahoitus.fi/mcp/applicant";
const root = new URL("..", import.meta.url).pathname;
const failures = [];
const fail = (message) => failures.push(message);
const json = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));

function proseWordCount(markdown) {
  const withoutFences = markdown.replace(/```[\s\S]*?```/g, " ");
  return (withoutFences.match(/[A-Za-zÅÄÖåäö0-9]+/g) ?? []).length;
}

const marketplace = json(".claude-plugin/marketplace.json");
for (const entry of marketplace.plugins) {
  const dir = entry.source.replace(/^\.\//, "");
  const manifest = json(join(dir, ".claude-plugin/plugin.json"));
  if (manifest.name !== entry.name) fail(`${dir}: manifest name ${manifest.name} differs from marketplace entry ${entry.name}`);
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version ?? "")) fail(`${dir}: version must be x.y.z`);

  const readmePath = join(root, dir, "README.md");
  if (!existsSync(readmePath)) fail(`${dir}/README.md: missing (required by Anthropic directory validation)`);
  else if (proseWordCount(readFileSync(readmePath, "utf8")) < 40) fail(`${dir}/README.md: must contain at least 40 words outside code blocks`);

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
      const clean = url.replace(/[.,;:]+$/, "");
      if (!/^https:\/\/(www|api|docs)\.selkorahoitus\.fi(\/|$)/.test(clean)) fail(`${skill}: unexpected URL ${clean}`);
    }
  }
}

if (failures.length) {
  for (const message of failures) console.error(`FAIL ${message}`);
  process.exit(1);
}
console.log("check passed");
