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

## 운영자 신고 관리 · 도배 방지 (2차 마이그레이션)
- `community-moderation.sql`은 전용 Academy 프로젝트에만 1차 스키마 이후 적용한다.
- 운영자 역할은 `academy_private.moderators`에 검증된 Auth UUID를 DB 관리자가 별도 등록할 때만 부여한다. 기본 운영자는 없다. 회원은 직접 역할을 부여하거나 신고·처리 이력에 접근할 수 없다.
- `/time/academy/admin`은 회원 설정 및 운영자 권한을 확인한다. 신고 대기열(최대 50건), 게시글 숨김 또는 신고 종결, 처리 이력을 제공한다. 숨김 해제와 댓글 신고, 회원 제재는 후속 개발 범위다.
- DB 트리거가 10분 고정 구간마다 회원별 게시글 5건/댓글 20건/신고 5건을 제한한다. 경계 시점의 연속 구간 사용 및 다계정 남용은 별도 모니터링이 필요하다. 오래된 버킷은 해당 회원의 다음 쓰기 시 정리된다. 전체 보존/삭제 정책은 운영 전 확정한다.
- 소셜 로그인, 이메일 발송, 약관·개인정보 안내, 실제 회원/운영자 계정 통합 시험 전에는 활성화 플래그를 false로 유지한다.
- 로컬 검증: PGlite에 두 SQL을 적용한 뒤 `community-moderation-test.mjs` 실행. 실제 Supabase Auth/OAuth/E2E 검증을 대체하지 않는다.
