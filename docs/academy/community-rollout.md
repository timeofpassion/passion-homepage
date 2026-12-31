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

## 전자책 판매 기반 (3차 마이그레이션)
- `commerce-foundation.sql`: 전용 Academy DB에 전자책 9종 검수 초안, 회원 본인 주문 조회용 테이블, 비공개 지급 권한 테이블 추가. 가격은 기존 크몽 기준 후보이며 확정 가격이 아니다.
- 기존 로컬 검수 PDF의 크기와 SHA-256을 대조했다. 원본 NAS 재확인은 연결 오류로 보류한다. 원고 PDF를 저장소나 공개 URL에 올리지 않는다.
- 판매 활성화 조건은 확정 가격, 승인된 자산 경로, 승인된 자산 해시 및 승인 시각이다. 전 상품 판매 비활성화, 주문 및 지급권한 0건으로 시작한다.
- 내 서재는 승인된 회원 인증 후 본인 주문 내역만 읽는다. 신규 PG 계약 전에는 주문 생성·결제 확인·환불·PDF 다운로드 API를 제공하지 않는다. 구매자는 결제 여부나 가격/지급 권한을 변경할 수 없다.
- PG 도입 후 서버에서 금액 및 상품 확정 상태와 실제 승인 결과를 검증하고, 주문과 지급권한을 원자적으로 확정하며 중복 승인 및 환불 시 권한을 처리한다. 실 PG 검증 및 비공개 저장소 파일 권한·캐시 보호 검증 전에는 결제를 켜지 않는다. 법적 보존/삭제 정책 승인 전 사용자 삭제 경로도 별도 검토한다.

## 운영자 비공개 시범 운영 (4차 마이그레이션)
- operator-pilot.sql: 검증된 Auth 계정과 DB 운영자 역할이 모두 있는 운영자에 한해 별도 운영자 프로필, 대시보드, 신고 운영을 허용한다. 공개 회원 약관 동의에는 기록을 생성하지 않는다. 운영자 표시 이름은 실제 등록 후 변경할 수 있다.
- production ACADEMY_OPERATOR_ENABLED=true, ACADEMY_OPERATOR_EMAIL=지정된 운영자 계정. 기존 ACADEMY_COMMUNITY_ENABLED=false 유지. 신규 가입은 전용 Supabase Auth 설정에서도 비활성화한다. 이메일 인증 필수, 익명 로그인 비활성화.
- 기존 Magic link or OTP 템플릿에 일회용 Token을 추가했다. /time/academy/admin 에서 이메일과 코드로 인증한다. 사용자에게 코드를 채팅으로 받지 않는다. 내장 메일은 시범 운영 전용이며 외부 가입 출시 전 SMTP/약관/소셜 인증 검토 필요. 별도 유료 서비스를 계약하지 않는다.
- 운영자 로그인 및 신고 API의 응답은 no-store, 운영자 여부는 UUID 기반 DB 권한과 인증된 이메일을 매 요청 확인. 공개 회원과 별도 쿠키. 외부 회원 본인 동의부터 시작하는 출시 흐름은 변경하지 않는다.
- 로컬 PGlite 테스트 14개, Next build 확인. 실제 세션 검증은 지정 운영자 이메일 OTP 입력 후 수행한다.
