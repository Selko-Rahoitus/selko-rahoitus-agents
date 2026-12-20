# Selko Rahoitus for AI agents

Selko Rahoitus is a Finnish financing broker for businesses: one application reaches several lenders, and the lenders make the offers. This repository holds the plugin that connects AI assistants to Selko Rahoitus's customer MCP server (`https://api.selkorahoitus.fi/mcp/applicant`):

- **Check financing options** (`check_financing_options`): check matching Selko Rahoitus Finnish financing products (`yrityslaina`, `yrityslimiitti`, `laskurahoitus`) and configured lender counts for optional amount, revenue, and legal form filters. No sign-in.
- **Estimate a business loan** (`estimate_business_loan`): monthly instalments, total cost and effective annual rate (todellinen vuosikorko). No sign-in.
- **Calculate late payment interest** (`calculate_late_payment_interest`, viivästyskorko) on an unpaid invoice under Finnish law. No sign-in.
- **Project cash flow** (`project_cash_flow`): a 6 or 12 month forecast from the business's own figures. No sign-in.
- **Prepare a financing application** (`start_application`, `application_approval_status`): prefill ordinary business and contact details for a browser approval link on Selko Rahoitus's own page, where the applicant verifies their email, adds any personal identity code (`henkilötunnus`), accepts consents, and submits.
- **Connected applicant views and drafts** (`list_my_applications`, `show_my_application`, `list_my_offers`, `continue_draft`, `discard_draft`): optional signed-in tools using an emailed six-digit code on Selko Rahoitus's page.

## Connect

The server address is `https://api.selkorahoitus.fi/mcp/applicant`. See the [Connect your assistant guide](https://docs.selkorahoitus.fi/en/agentit/yhdista-oma-avustaja) for one-click links and client setup instructions (Claude, ChatGPT, Claude Code, Codex, Cursor, VS Code, Gemini CLI, and Grok).

### Claude Code

```sh
claude plugin marketplace add Selko-Rahoitus/selko-rahoitus-agents
claude plugin install selko-rahoitus@selko-rahoitus-agents
```

Or add only the server: `claude mcp add --transport http selko-rahoitus https://api.selkorahoitus.fi/mcp/applicant`.

### Codex

```sh
codex plugin marketplace add Selko-Rahoitus/selko-rahoitus-agents
codex plugin add selko-rahoitus@selko-rahoitus-agents
```

Or add only the server: `codex mcp add selko-rahoitus --url https://api.selkorahoitus.fi/mcp/applicant`.

### ChatGPT, Claude, Cursor, VS Code, Gemini CLI, and Grok

Add a custom connector or remote Streamable HTTP MCP server with `https://api.selkorahoitus.fi/mcp/applicant`. Calculators and first-time `start_application` work without sign-in; connecting your applicant account uses an emailed six-digit code on Selko Rahoitus's page.

## Apply for financing

Apply directly at [selkorahoitus.fi/hakemus](https://www.selkorahoitus.fi/hakemus). Consents, identity details (`henkilötunnus`), and final submission always stay on Selko Rahoitus's own page, never inside an assistant conversation.

## Privacy and terms

- [Connect your assistant guide](https://docs.selkorahoitus.fi/en/agentit/yhdista-oma-avustaja)
- [Privacy policy](https://www.selkorahoitus.fi/tietosuoja)
- [Terms of use](https://www.selkorahoitus.fi/kayttoehdot)
- [Contact](https://www.selkorahoitus.fi/yhteystiedot)
