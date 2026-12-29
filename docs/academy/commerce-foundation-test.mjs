import { PGlite } from '@electric-sql/pglite';
import { readFile } from 'node:fs/promises';
const db=new PGlite();
const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222',c='33333333-3333-4333-8333-333333333333';
await db.exec(`
create role anon; create role authenticated; create schema auth; grant usage on schema auth to anon,authenticated;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as \$\$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid\$\$;
create function auth.jwt() returns jsonb language sql stable as \$\$select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb\$\$;
insert into auth.users values ('${a}'),('${b}'),('${c}');
`);
await db.exec(await readFile(new URL('./community-schema.sql', import.meta.url),'utf8'));
await db.exec(await readFile(new URL('./commerce-foundation.sql', import.meta.url),'utf8'));
const role=async(role,user='',claims='{}')=>{await db.exec('reset role');await db.query('select set_config($1,$2,false),set_config($3,$4,false)',['request.jwt.claim.sub',user,'request.jwt.claims',claims]);await db.exec('set role '+role);};
const check=(truth,msg)=>{if(!truth)throw Error(msg);console.log('PASS',msg);};
const denied=async(sql,msg)=>{let failed=false;try{await db.query(sql);}catch{failed=true;}check(failed,msg);};

check((await db.query('select count(*)::int as n from academy_private.sale_products')).rows[0].n===9,'nine draft catalog products');
check((await db.query('select count(*)::int as n from academy_private.sale_products where sale_enabled or approved_price is not null or approved_asset_key is not null')).rows[0].n===0,'no draft is approved or enabled');
await denied("update academy_private.sale_products set sale_enabled=true where slug='blog-ai-search'",'unreviewed asset/price cannot be enabled');
for(const u of [a,b]){await role('authenticated',u,'{"is_anonymous":false}');await db.query("insert into academy_profiles(id,nickname,consent_version) values ($1,'member','2026-12-29-v1')",[u]);}
await db.exec('reset role');
const order=(await db.query("insert into public.academy_orders(buyer_id,product_slug,product_title,amount_krw) values ($1,'blog-ai-search','test',30000) returning id",[a])).rows[0].id;
await role('anon');await denied('select id from public.academy_orders','anon cannot read orders');
await role('authenticated',a,'{"is_anonymous":false}');
check((await db.query('select id,status from public.academy_orders')).rows[0].id===order,'buyer sees own order');
await denied("update public.academy_orders set status='paid'",'buyer cannot mark paid');
await denied("insert into public.academy_orders(buyer_id,product_slug,product_title,amount_krw) values ('"+a+"','blog-ai-search','fake',1)",'buyer cannot create tampered order');
await denied('select * from academy_private.sale_products','buyer cannot inspect draft files or candidate price');
await denied('select * from academy_private.purchase_entitlements','buyer cannot access private fulfillment table');
await denied("insert into academy_private.purchase_entitlements(order_id,asset_key,asset_sha256) values ('"+order+"','fake','"+"a".repeat(64)+"')",'buyer cannot grant download entitlement');
await role('authenticated',b,'{"is_anonymous":false}');check((await db.query('select id from public.academy_orders')).rows.length===0,'different buyer cannot read order');
await role('authenticated',c,'{"is_anonymous":false}');check((await db.query('select id from public.academy_orders')).rows.length===0,'unprofiled account cannot read order');
await db.close();
