# Selko Rahoitus

Selko Rahoitus is a Finnish financing broker for businesses. One application reaches several lenders, and the lenders make the credit decisions and offers.

## What this plugin connects to

This plugin ships one skill (`business-financing`) and points at Selko Rahoitus's remote Streamable HTTP MCP server at `https://api.selkorahoitus.fi/mcp/applicant`. It ships no local scripts, hooks, or executables.

## Tools and data handling

- **Free financing options and calculators (no sign-in):** `check_financing_options` checks which Selko Rahoitus Finnish financing products (`yrityslaina`, `yrityslimiitti`, `laskurahoitus`) and configured lenders match optional amount, monthly revenue, and legal form filters. `estimate_business_loan`, `calculate_late_payment_interest`, and `project_cash_flow` compute estimates from the numbers you enter. They store nothing, run no credit checks, and read no account data.
- **Prepare a financing application (`start_application`, `application_approval_status`):** Prepares ordinary business and contact fields as a short-lived proposal and returns a link to Selko Rahoitus's own approval page. No email is sent and no lead or application is created until you verify your email with a six-digit code, review or edit the details, add any personal identity code (`henkilötunnus`) if a lender requires it, accept consents, and submit in your browser on Selko Rahoitus's page.
- **Connected applicant tools (optional OAuth sign-in on Selko Rahoitus's page):** When you connect your applicant account with an emailed code and grant access, `list_my_applications`, `show_my_application`, and `list_my_offers` read your own applications and lender offers, and `continue_draft` and `discard_draft` open browser approvals on Selko Rahoitus's page. Connections expire after 14 days at the latest and can be revoked at any time in Selko Rahoitus's offer portal.

Selko Rahoitus never asks for a personal identity code (`henkilötunnus`), passwords, bank credentials, or consent choices inside an assistant conversation.

## Install

In Claude Code:

```text
/plugin install selko-rahoitus --marketplace Selko-Rahoitus/selko-rahoitus-agents
```

Or connect any MCP client directly to `https://api.selkorahoitus.fi/mcp/applicant`.

## Documentation and policies

- [Connect your assistant guide](https://docs.selkorahoitus.fi/en/agentit/yhdista-oma-avustaja)
- [Privacy policy](https://www.selkorahoitus.fi/tietosuoja)
- [Terms of use](https://www.selkorahoitus.fi/kayttoehdot)
- [Contact Selko Rahoitus](https://www.selkorahoitus.fi/yhteystiedot)
