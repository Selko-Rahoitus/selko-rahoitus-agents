# Selko Rahoitus agents

The public plugin that gives AI assistants Selko Rahoitus's free business financing tools. The tools themselves run on Selko Rahoitus's server (`https://api.selkorahoitus.fi/mcp/applicant`), owned by the private `Selko-Rahoitus/selko-platform` repository; this repository holds only the plugin: a marketplace file, one plugin's manifest, its MCP server entry and its skills.

## Rules

- **Public repository.** Nothing here may name internal systems, staff tools, credentials, lenders' terms or anything from `selko-platform` beyond the public server address. `node scripts/check.mjs` fails on a non-public server address.
- **No executable code in the plugin.** No `hooks/`, `bin/`, `commands/` or scripts under `plugins/`. An installed plugin runs with the user's privileges; this one only points at a server and teaches a skill. `node scripts/check.mjs` enforces it.
- **Literal URLs.** The server address is written out in `.mcp.json` and in each skill's `agents/openai.yaml`; Codex does not expand variables.
- **Name only what ships.** A skill names only tools the server serves today. A new tool reaches the skill after it is live in `selko-platform`.
- **Version on every change.** Bump `version` in `plugins/selko-rahoitus/.claude-plugin/plugin.json` with every change to the plugin; clients keep the cached copy until it changes.

## Checks

```sh
node scripts/check.mjs
claude plugin validate .
```

Both must pass before a commit.
