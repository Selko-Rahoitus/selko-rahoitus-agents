---
name: business-financing
description: Estimate business financing for a Finnish company with Selko Rahoitus's free tools. Use when someone asks what a business loan costs, its monthly payment or effective annual rate (todellinen vuosikorko), how much late payment interest (viivästyskorko) an overdue invoice earns, or whether their cash will run short in the coming months.
---

# Business financing with Selko Rahoitus

Selko Rahoitus is a Finnish financing broker for businesses. One application reaches several lenders, and the lenders make the offers. The `selko-rahoitus` MCP server computes examples from the figures the user gives. It needs no sign-in, stores nothing and reads no one's data.

## Tools

- `estimate_business_loan`: monthly instalments, total cost and effective annual rate for 1 000 to 5 000 000 euros over 1 to 60 months. Use `interest_and_fees` for a nominal rate with optional setup and monthly fees, or `fixed_fee` for a fixed monthly percentage or a fixed total fee with no interest.
- `calculate_late_payment_interest`: interest on one unpaid invoice under Finnish law, split by Suomen Pankki's half-year rate periods, plus the 40 euro standard compensation when the payer is a business or public entity. Dates are `YYYY-MM-DD`.
- `project_cash_flow`: a 6 or 12 month forecast from the business's own monthly receipts and payments, with the lowest balance and whether a gap is temporary or structural.

## How to use them

1. Ask only for the figures the tool needs. Use the user's own numbers; when a figure is missing, ask rather than invent it.
2. Report the result with its `basis`: it is an estimate from the user's figures, not an offer or a lender's decision. Give the `pageUrl` so the user can check the figures on Selko Rahoitus's own calculator.
3. When a tool returns an error code, explain it in plain words. `months_out_of_range` and `amount_out_of_range` mean the loan is outside what the calculator covers; `not_late` means the invoice was paid on time; `outside_table` means the dates reach a period with no published rate.
4. Answer in the user's language. Use the Finnish terms when the user writes Finnish.

## Never

- Never ask for a personal identity code (henkilötunnus), passwords, bank credentials or card details. Selko Rahoitus asks for what a lender needs on its own pages, never through an assistant.
- Never present an estimate as a loan offer, an approval or a credit decision. Selko Rahoitus does not lend or decide; lenders do.

## Applying

To apply for financing, send the user to Selko Rahoitus's application at https://www.selkorahoitus.fi/hakemus. The application, consent and any identity details are filled in on Selko Rahoitus's own page.
