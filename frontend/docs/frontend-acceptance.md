# Milestone 11 acceptance and integration handoff

Run `node --test tests/marketplace.test.cjs`, lint, typecheck and build. The test uses isolated in-memory storage, not browser data.

Public routes: /, /brands, /creators. Account routes: /login, /brand/register, /creator/register, /verify-email, /forgot-password, /reset-password, /brand/onboarding, /creator/onboarding. Workspaces: /brand/dashboard, /creator/dashboard, /admin/dashboard. Test unknown route.

Browser acceptance: at 320, 390, 768, 1440px check navigation, overflow, keyboard focus, forms, reduced motion, empty results, error recovery. Run brand publish → creator apply → brand accept → submit → approve → verify → earnings → payout → support → admin resolve. Use fictional data.

Integration blockers: backend authorization, real evidence upload, social verification, immutable ledger, reconciliation of campaign and wallet balances, commission/tax, payout approval, audit integrity, real notifications. Overview sample charts are not business analytics. No production domain assumed; add canonical URLs and sitemap after domain selection. No claim of WCAG compliance or measured performance improvement.
