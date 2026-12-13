# Module 03B
Merge at repository root. All files additive. Run mvnw.cmd clean test, then start-auth.ps1. V4 extends V3. All endpoints require Bearer JWT; prefix /api/v1. Responses use snake_case DB columns. List endpoints return up to 50 rows, offset defaults to zero.

- GET /creators: brand-only directory (no email).
- POST /campaigns/{c}/applications: creator, no body, published only.
- POST /campaigns/{c}/invitations: owner brand, JSON {"creatorId":123}, published only.
- GET /campaigns/{c}/participations: owner brand.
- GET /creators/me/participations: creator's own records.
- GET /campaigns/{c}/participations/{p}: owner or participating creator, includes snapshot deliverables.
- POST /campaigns/{c}/participations/{p}/{action}: no body. Brand approve/reject APPLIED, revoke INVITED/APPROVED. Creator accept/decline INVITED/APPROVED, withdraw APPLIED. ACCEPTED terminal in this module.

Acceptance records timestamp and reserves fixed reward against gross campaign budget under campaign row lock. Approval/invitation does not reserve capacity. No payment, commission, tax or ledger movement. One participation per creator per campaign, no reapplication yet. Eligibility is active creator account and published campaign with future deliverables; no audience criteria yet. No public funding bypass. Existing publish endpoint remains blocked; positive end-to-end participation requires trusted funding integration or an isolated disposable test database fixture, never manual edits to real campaign funding state. Unit tests cover pure rules only; concurrent acceptance and SQL integration tests remain pending. Existing global duplicate-key handler may return account-specific message for unexpected uniqueness conflicts.
