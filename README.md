# Selko Rahoitus for AI agents

Selko Rahoitus is a Finnish financing broker for businesses: one application reaches several lenders, and the lenders make the offers. This repository holds the plugin that gives AI assistants Selko's free business financing tools:

- **Estimate a business loan**: monthly instalments, total cost and effective annual rate (todellinen vuosikorko).
- **Calculate late payment interest** (viivästyskorko) on an unpaid invoice under Finnish law.
- **Project cash flow**: a 6 or 12 month forecast from the business's own figures.

The tools need no account and store nothing. They compute examples from the figures you give; lenders make the offers.

## Connect

The server address is `https://api.selkorahoitus.fi/mcp/applicant`.

### Claude Code

```sh
claude plugin marketplace add Selko-Rahoitus/selko-agents
claude plugin install selko-financing@selko
```

Or add only the server: `claude mcp add --transport http selko https://api.selkorahoitus.fi/mcp/applicant`.

### Codex

```sh
codex plugin marketplace add Selko-Rahoitus/selko-agents
codex plugin add selko-financing@selko
```

Or add only the server: `codex mcp add selko --url https://api.selkorahoitus.fi/mcp/applicant`.

### ChatGPT, Claude and other assistants

Add a custom connector with the server address above. No sign-in is needed.

## Apply for financing

Apply at [selkorahoitus.fi/hakemus](https://www.selkorahoitus.fi/hakemus). The application, consent and any identity details are always filled in on Selko's own page, never through an assistant.

## Privacy and terms

- [Privacy policy](https://www.selkorahoitus.fi/tietosuoja)
- [Terms of use](https://www.selkorahoitus.fi/kayttoehdot)
- [Contact](https://www.selkorahoitus.fi/yhteystiedot)
