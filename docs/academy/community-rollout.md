# PASSION COMMUNITY backend rollout
This code is deliberately disabled until a separate project, reviewed public legal policies, usable auth providers and security tests are ready. Never point these variables at the shared intranet database.

## Required configuration (server environment only)
- ACADEMY_COMMUNITY_ENABLED=true (last step; otherwise all member mutations fail closed)
- ACADEMY_SUPABASE_PROJECT_REF, ACADEMY_SUPABASE_URL, ACADEMY_SUPABASE_PUBLISHABLE_KEY (dedicated project; publishable key only)
- ACADEMY_SITE_URL=https://www.timeofpassion.com
- ACADEMY_CONSENT_VERSION=2026-12-29-v1 (must match DB constraint and approved policy; future versions need migration)
- ACADEMY_TERMS_URL, ACADEMY_PRIVACY_URL (approved HTTPS policy pages)
- ACADEMY_AUTH_PROVIDERS=email,google,kakao (add naver only after custom OAuth provider and profile mapping validated)
- Auth redirect allowlist: https://www.timeofpassion.com/time/academy/auth/callback. Email magic-link template must either supply PKCE code or link to callback with token_hash; use a production SMTP provider and anti-abuse settings before opening registration. Do not log tokens.
- Google, Kakao: configure approved OAuth client IDs/secrets in dedicated project. Naver: custom:naver provider, validate nested response mapping, email verification and account linking. Never reuse employee-app secrets.

## Database and tests
Apply community-schema.sql only to a new dedicated project after reviewing database grants. Check anon cannot select/write any member content; authenticated without profile cannot access posts; members cannot modify another author's posts/comments, change author/hidden fields or read reports; hidden posts/comments disappear even on direct API. Check member signout, callback, separate cookies, consent, RLS, XSS rendered as text, report uniqueness, pagination. Before general public launch: rate limits, anti-spam, account deletion/export and admin moderation queue. Set email sending limits and CAPTCHA or invite-only pilot in provider console. Test each enabled provider with consented test accounts and real redirect configuration.

## Current scope
Login/OTP and OAuth initiation, callback, nickname setup, list/search, compose, detail, comments, own edit/delete and reports endpoint. No purchased file access, payment, image upload or intranet-admin integration yet. Member posts always private/noindex. Existing catalog integration remains unchanged. Never activate public traffic before moderation/admin and policy readiness.

## Local RLS regression test
Copy community-schema.sql and community-rls-test.mjs to a temporary directory, install @electric-sql/pglite there (not in production dependencies), then run node community-rls-test.mjs. This exercises real Postgres RLS with stand-in auth.uid/auth.jwt functions; it is not a substitute for live Supabase Auth + PostgREST provider tests.
