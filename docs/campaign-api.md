# Campaign module 03A
All routes require Bearer JWT. Base /api/v1/campaigns. Brand owns drafts; creators can only read published campaigns (none until funding integration). All money is integer paise, INR only. Reward is fixed per creator for the full deliverable bundle. Responses use snake_case database keys. List returns at most 50 rows, offset defaults to zero.

- POST / : create (201); JSON {"title":"Pilot","brief":"Campaign brief","currency":"INR","budgetMinor":100000,"rewardMinor":10000}
- GET / : own campaigns for brands, published for creators
- GET /{id} : detail including deliverables
- PUT /{id} : replace draft fields, same body as create
- POST /{id}/deliverables : add (201); JSON {"platform":"Instagram","contentType":"Reel","quantity":1,"dueDate":"2027-12-31"}
- DELETE /{id}/deliverables/{deliverableId} : remove (204)
- POST /{id}/submit : DRAFT -> AWAITING_FUNDING; requires deliverables with future deadlines
- POST /{id}/reopen : AWAITING_FUNDING -> DRAFT
- POST /{id}/cancel : DRAFT or AWAITING_FUNDING -> CANCELLED
- POST /{id}/publish : always 409 until trusted financial integration exists

Errors: 400 invalid input, 401 unauthenticated, 403 wrong role, 404 inaccessible/missing campaign, 409 invalid state. No public funding override. Participation table is reserved for next increment; applications, invitations, agreements, eligibility, funding and publication are not implemented. Do not manually mark campaigns published. Reopen/cancel rules must be revisited when funding reservations exist.

Install: merge backend and docs at project root, run .\\mvnw.cmd clean test from backend, then existing start-auth.ps1. No existing files replaced. Expected eight tests if prior four remain. V3 adds three tables. Compilation and MySQL integration not verified in author environment.
