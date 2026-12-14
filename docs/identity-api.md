# Module 02 — Identity
Merge backend and docs into the existing project. Replace pom.xml and backend/.gitignore. Existing application.yml and V1 remain untouched. Stop Spring Boot, keep Docker running. From backend run ` .\mvnw.cmd clean test ` then `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\start-auth.ps1`. Never commit .jwt-secret.local or share tokens. Use Swagger at http://127.0.0.1:8080/swagger-ui/index.html.

Base: /api/v1. JSON requests; protected calls require Authorization: Bearer ACCESS_TOKEN.

| Method/path | JSON fields | Result |
|---|---|---|
| POST /auth/register/brand | email,password,displayName,companyName | 201 session |
| POST /auth/register/creator | email,password,displayName | 201 session |
| POST /auth/login | email,password | session |
| POST /auth/refresh | refreshToken | rotated session |
| POST /auth/logout | refreshToken | 204 |
| POST /auth/change-password | oldPassword,newPassword | 204; protected |
| GET /users/me | none | user |
| PATCH /users/me | displayName | user |
| GET /brands/me | none | brand only |
| PATCH /brands/me | companyName,website,industry (optional) | brand only |
| GET /creators/me | none | creator only |
| PATCH /creators/me | bio,contentCategory (optional) | creator only |

Session fields: accessToken, refreshToken, tokenType (Bearer), expiresIn (900 seconds). Refresh lifetime 14 days. Null profile patch fields mean unchanged. Passwords minimum 12 characters, maximum 72 UTF-8 bytes. No public admin registration. Logout revokes refresh only; access token expires naturally. Password change invalidates existing tokens. Test duplicate registration (409), missing access token (401), wrong role (403), refresh rotation and password change. Development only: email verification, password recovery, rate limits, admin provisioning, replay-family detection, cleanup, and integration tests pending. Flyway compatibility warning unchanged. JDBC used for identity; JPA retained. No frontend changes. Unit tests are source-level checks, not integration coverage.
