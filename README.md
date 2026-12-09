# InvoiceFlow AI

A portfolio MVP for accounts payable workflows, built with Next.js, TypeScript, Mongoose and Stripe.

## Try the demo
Node.js 22 recommended.
```sh
npm install
npm run dev
```
Open http://localhost:3000 and select Open demo. No credentials required. Sample invoices persist locally in your browser.

## Features
- Invoice CRUD, approval transitions, search, filters and CSV export.
- Expense breakdown and vendor balances.
- Optional cloud account and invoice APIs.
- Optional local AI document extraction and Stripe test subscriptions.

## Verification
Run npm run typecheck, npm test and npm run build. GitHub Actions runs these checks on feature branches and pull requests to develop/main.

## Deployment
Import the repository into Vercel using Next.js defaults. For a public portfolio demo, leave ACCOUNTS_ENABLED false and do not configure paid API credentials. AI extraction is disabled on Vercel. See docs/DEVELOPMENT.md for controlled integration testing.

## Limitations
This is a portfolio demo, not a production accounting system. Cloud accounts, Stripe and AI extraction require configuration and end-to-end testing. Email verification, recovery, abuse protection and paid entitlement enforcement remain release gates for a commercial service. Do not enter confidential invoices into the public demo.
