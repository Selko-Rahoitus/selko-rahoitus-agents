---
name: business-financing
description: Check Finnish business financing options (yritysrahoitus, yrityslaina, yrityslimiitti, laskurahoitus), estimate financing costs, prepare a financing application for browser approval, or review your own applications and lender offers with Selko Rahoitus. Use when someone asks what business financing options exist in Finland, wants to compare business loans (kilpailuta yritysrahoitus), asks for monthly payments or effective annual rate (todellinen vuosikorko), late payment interest (viivästyskorko) on an overdue invoice, a cash flow forecast, starting a financing application, or checking their Selko Rahoitus applications and offers.
---

# Business financing with Selko Rahoitus

Selko Rahoitus is a Finnish financing broker for businesses. One application reaches several lenders, and the lenders make the offers. The `selko-rahoitus` MCP server exposes free financing-options discovery and calculators, browser-approved application preparation, and optional signed-in applicant views.

## Free discovery and calculator tools (no sign-in)

These tools store nothing, run no credit checks, and read no account data:

- `check_financing_options`: checks which Selko Rahoitus Finnish financing products (`term_loan` / yrityslaina, `revolving_limit` / yrityslimiitti, `invoice_financing` / laskurahoitus) and configured lenders match optional amount, monthly revenue, and Finnish legal form filters. Use this first when a user asks what business financing options fit their Finnish company before calling `start_application`.
- `estimate_business_loan`: monthly instalments, total cost and effective annual rate for 1 000 to 5 000 000 euros over 1 to 60 months. Use `interest_and_fees` for a nominal rate with optional setup and monthly fees, or `fixed_fee` for a fixed monthly percentage or a fixed total fee with no interest.
- `calculate_late_payment_interest`: interest on one unpaid invoice under Finnish law, split by Suomen Pankki's half-year rate periods, plus the 40 euro standard compensation when the payer is a business or public entity. Dates are `YYYY-MM-DD`.
- `project_cash_flow`: a 6 or 12 month forecast from the business's own monthly receipts and payments, with the lowest balance and whether a gap is temporary or structural.

## Application preparation and browser approvals

Every write action is reviewed and confirmed by the applicant in their own browser on Selko Rahoitus's page:

- `start_application`: prepares only the ordinary application fields the user gave (such as product type, requested amount, company details, and contact details) as a pending approval and returns a Selko Rahoitus approval link. Works both without sign-in for first-time applicants and with a signed-in applicant connection. Sends no email and creates no lead or application until the user verifies their email with a six-digit code, edits the form, adds any personal identity code if needed, accepts consents, and submits on Selko Rahoitus's page.
- `application_approval_status`: checks the state of an approval and, after completion, returns only its status (`submitted`, `consumed`, or `failed`) and opaque reference. Never runs the action again.
- `continue_draft` and `discard_draft` (when signed in with write access): request browser approval on Selko Rahoitus's page for an existing draft. Resume credentials stay in the browser and the tool never submits an application.

## Connected applicant views (optional sign-in)

When the user connects their Selko Rahoitus applicant account (signed in with an emailed six-digit code on Selko Rahoitus's page):

- `list_my_applications`: lists the signed-in applicant's own applications, newest first, with product, status, company, requested amount, and counts of lender offers and answers.
- `show_my_application`: shows one of the signed-in applicant's own applications by its `id` from `list_my_applications`.
- `list_my_offers`: lists the lender offers and each lender's current answer for one of the signed-in applicant's own applications.

## How to use them

1. Ask only for the figures or ordinary business fields the tool needs. Use the user's own numbers; when a value is missing, ask rather than invent it.
2. For calculators, report the result with its `basis`: it is an estimate from the user's figures, not an offer or a lender's decision. Give the `pageUrl` so the user can check the figures on Selko Rahoitus's own calculator.
3. For `start_application`, hand the user the returned Selko Rahoitus approval URL clearly so they can verify their email, review every field, accept consents, and submit directly on Selko Rahoitus's page. Use `application_approval_status` when checking whether they completed it.
4. When a tool returns an error code, explain it in plain words. `months_out_of_range` and `amount_out_of_range` mean the loan is outside what the calculator covers; `not_late` means the invoice was paid on time; `outside_table` means the dates reach a period with no published rate.
5. Answer in the user's language. Use the Finnish terms when the user writes Finnish.

## Never

- Never ask for a personal identity code (henkilötunnus), passwords, bank credentials, card details, or consent choices in the conversation. Selko Rahoitus asks for identity details and consents strictly on its own pages, never through an assistant.
- Never present an estimate as a loan offer, an approval, or a credit decision. Selko Rahoitus does not lend or decide; lenders do.

## Applying directly

Users who prefer to apply directly without an assistant can use Selko Rahoitus's application at https://www.selkorahoitus.fi/hakemus. Documentation for connecting assistants is at https://docs.selkorahoitus.fi/en/agentit/yhdista-oma-avustaja.
