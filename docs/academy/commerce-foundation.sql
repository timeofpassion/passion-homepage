-- Academy-only, no checkout or payment confirmation endpoint is enabled.
begin;
create table academy_private.sale_products (
 slug text primary key check(slug ~ '^[a-z0-9-]+$'),
 title text not null,
 candidate_price integer not null check(candidate_price>0),
 approved_price integer check(approved_price>0),
 currency text not null default 'KRW' check(currency='KRW'),
 draft_sha256 text not null check(draft_sha256 ~ '^[0-9a-f]{64}$'),
 draft_bytes bigint not null check(draft_bytes>0),
 draft_pages integer not null check(draft_pages>0),
 asset_status text not null default 'review_required' check(asset_status in ('review_required','approved')),
 approved_asset_key text,
 approved_asset_sha256 text check(approved_asset_sha256 ~ '^[0-9a-f]{64}$'),
 approved_at timestamptz,
 sale_enabled boolean not null default false,
 check(not sale_enabled or (approved_price is not null and asset_status='approved' and approved_asset_key is not null and approved_asset_sha256 is not null and approved_at is not null))
);
alter table academy_private.sale_products enable row level security;
revoke all on academy_private.sale_products from public,anon,authenticated;

create table public.academy_orders (
 id uuid primary key default gen_random_uuid(),
 buyer_id uuid not null references auth.users(id) on delete restrict,
 product_slug text not null references academy_private.sale_products(slug),
 product_title text not null,
 amount_krw integer not null check(amount_krw>0),
 status text not null default 'pending' check(status in ('pending','paid','cancelled','refunded')),
 created_at timestamptz not null default now(),
 paid_at timestamptz,
 check((status in ('paid','refunded') and paid_at is not null) or (status in ('pending','cancelled') and paid_at is null))
);
create index academy_orders_buyer_created_idx on public.academy_orders(buyer_id,created_at desc,id);
create index academy_orders_product_idx on public.academy_orders(product_slug);
alter table public.academy_orders enable row level security;
revoke all on public.academy_orders from public,anon,authenticated;
grant select(id,product_slug,product_title,amount_krw,status,created_at,paid_at) on public.academy_orders to authenticated;
create policy academy_order_owner_read on public.academy_orders for select to authenticated using (
 (select academy_private.is_member()) and buyer_id=(select auth.uid())
);

-- Independent fulfillment record. Only a verified payment handler may create this later.
-- No authenticated/public grants and no download endpoint in this release.
create table academy_private.purchase_entitlements (
 order_id uuid primary key references public.academy_orders(id) on delete restrict,
 asset_key text not null,
 asset_sha256 text not null check(asset_sha256 ~ '^[0-9a-f]{64}$'),
 granted_at timestamptz not null default now(),
 revoked_at timestamptz,
 check(revoked_at is null or revoked_at>=granted_at)
);
alter table academy_private.purchase_entitlements enable row level security;
revoke all on academy_private.purchase_entitlements from public,anon,authenticated;

-- All nine entries are private review drafts; no approved asset or sale price is assigned.
insert into academy_private.sale_products(slug,title,candidate_price,draft_sha256,draft_bytes,draft_pages) values
 ('blog-ai-search','AI 검색 시대 네이버 블로그 완전 정복',30000,'2d2e48bff739aa3aa74fd2525764b2c779b1aa758ae08da20e11afb81453ac45',6951186,29),
 ('reviewer-marketing','체험단·기자단 직접 운영',99000,'8a21541031d40c176103f5f55ea63d859147fbbcc3e9974dcc0254ee92e261c1',7510370,28),
 ('claude-code-setup','비개발자를 위한 클로드코드 기본 세팅북',29000,'a5cf02520ec68c9544e60996a6e6597b43d7df857a9c5a14b95bf066b9d3b634',14107708,61),
 ('medical-xiaohongshu','의료광고·샤오홍슈 운영 가이드',49000,'1b3b71317e3160a293d21466132a6e469483b5f5c74f29b8fb591db675c99af1',5674031,65),
 ('youtube-global','해외 손님이 찾아오는 유튜브',29000,'be216278f2cb7e0c20da921fc3b7cfbc3aaf2b99185a3cee3bb270ba035c698c',9339579,42),
 ('medical-ad-review','의료광고 심의 세팅법',39000,'7ec9c4ffda98754f82c0d30213edeee9cdbb65d6796639829ba307fbbd47ab82',5911481,30),
 ('blog-homepage','홈페이지형 블로그 설치법',19000,'6aa3d908ecbffee3a60f490bb5118e9415009c8817e55907e7767c0144a171de',5389340,24),
 ('line-setup','LINE 공식계정 세팅법',29000,'320dccf1602624c571b5704b28e0ce5461b0c8c7a9e0da383430812662b4f7e3',6716000,37),
 ('youtube-channel-setup','유튜브 채널 세팅 따라하기',29000,'a87e90fca86c1f800e47ccdf15ae2273e0ba49a91e7a00866aca61ccb59b4361',8877474,30);
commit;
