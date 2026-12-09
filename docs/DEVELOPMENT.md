# Development and release
Node.js 22. Run npm install, npm run dev, npm run typecheck, npm test, npm run build.
Public demo: /workspace uses browser-local sample records. No credentials required.
Cloud preview: /account and /cloud. Copy .env.example to .env.local, configure MongoDB and a random session secret of at least 32 characters. Enable ACCOUNTS_ENABLED only in a controlled test environment until rate limiting, email verification, password recovery and abuse controls are implemented and tested.
Stripe: test keys only; configure a recurring test price, customer portal, APP_URL and webhook endpoint /api/billing/webhook for customer.subscription.created, updated and deleted. Test subscription status is informational; no paid entitlement enforcement yet.
AI: local development only, with OPENAI_API_KEY and INVOICE_EXTRACTION_ENABLED=local-only. Do not expose the development server publicly. Public deployment disables extraction.
Release gates: passing CI, manual browser QA, MongoDB integration and isolation tests, Stripe test checkout/webhook verification, AI extraction test, dependency audit, review of abuse controls. Do not claim production readiness. Vercel demo can run without secrets after QA.
