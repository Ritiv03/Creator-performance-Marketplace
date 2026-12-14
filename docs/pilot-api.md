# Consolidated pilot API
Base /api/v1; bearer JWT. Existing identity, campaign and participation contracts unchanged except funded publication now works. New endpoints return SQL snake_case fields unless explicitly stated. All amounts are INR paise. Admin actions record externally verified events; no bank or social API is called.

| Method and path | Role | JSON body |
|---|---|---|
| POST /admin/campaigns/{c}/funding | Admin | amountMinor, reference |
| POST /participations/{p}/content | Creator owner | deliverableId, slot (1-based), url (HTTPS) |
| GET /participations/{p}/content | Parties/admin | — |
| POST /participations/{p}/content/{id}/review | Brand owner | approve (boolean), note |
| POST /participations/{p}/content/{id}/publish | Creator owner | url |
| POST /participations/{p}/content/{id}/performance | Creator owner | views, clicks, conversions, evidence |
| POST /admin/participations/{p}/content/{id}/verify | Admin | — |
| POST /admin/participations/{p}/earnings | Admin | — |
| POST /admin/participations/{p}/payout | Admin | reference |
| GET /earnings | Parties/admin | — |
| GET /campaigns/{c}/ledger | Brand owner/admin | — |
| POST /participations/{p}/disputes | Parties | reason |
| GET /participations/{p}/disputes | Parties/admin | — |
| POST /admin/participations/{p}/disputes/{id}/resolve | Admin | reason |
| GET /notifications | Authenticated | — |
| POST /notifications/{id}/read | Authenticated owner | — |
| GET /admin/audit | Admin | — |
| GET /admin/dashboard | Admin | — |
| POST /admin/campaigns/{c}/complete | Admin | — |

Content states SUBMITTED -> APPROVED or REVISION -> PUBLISHED -> VERIFIED. Revision allows replacing the draft URL. All required slots must be verified before earning. Open disputes block earning and payout. Funding and payout references must be unique. Fees are zero in this pilot; reward is paid in full. Finance events are operational records, not double-entry accounting. Unused funds are not automatically refunded. No automatic fraud checks or transfers. Completion does not imply unused funds reconciled. Do not use for real money until reconciliation, refunds, provider verification, commission rules and security tests are implemented.
