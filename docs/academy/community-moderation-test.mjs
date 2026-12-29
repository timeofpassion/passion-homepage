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
await db.exec(await readFile(new URL('./community-moderation.sql', import.meta.url),'utf8'));
const role=async(role,user='',claims='{}')=>{await db.exec('reset role');await db.query('select set_config($1,$2,false),set_config($3,$4,false)',['request.jwt.claim.sub',user,'request.jwt.claims',claims]);await db.exec('set role '+role);};
const check=(truth,msg)=>{if(!truth)throw Error(msg);console.log('PASS',msg);};
const denied=async(sql,msg)=>{let failed=false;try{await db.query(sql);}catch{failed=true;}check(failed,msg);};

await role('anon');await denied('select public.academy_moderator_status()','anonymous cannot call moderator RPC');
for(const u of [a,b,c]){await role('authenticated',u,'{"is_anonymous":false}');await db.query("insert into academy_profiles(id,nickname,consent_version) values ($1,'member','2026-12-29-v1')",[u]);}
await role('authenticated',a,'{"is_anonymous":false}');
let post;
for(let i=0;i<5;i++){post=(await db.query("insert into academy_posts(author_id,board,title,body) values ($1,'questions','Title','Body') returning id",[a])).rows[0].id;}
await denied("insert into academy_posts(author_id,board,title,body) values ('"+a+"','questions','spam','body')",'sixth post blocked');
check((await db.query('select public.academy_moderator_status() as allowed')).rows[0].allowed===false,'member is not moderator');
await denied('select * from public.academy_moderation_queue()','member cannot access moderation queue');
await denied('select * from academy_private.moderators','member cannot see role assignments');
await denied("insert into academy_private.moderators(user_id) values ('"+a+"')",'member cannot elevate own role');
await denied('select * from academy_private.write_buckets','member cannot read or modify rate counters');
await role('authenticated',b,'{"is_anonymous":false}');
await db.query("insert into academy_reports(reporter_id,post_id,reason) values ($1,$2,'spam')",[b,post]);
await denied('select id from academy_reports','reports remain private');
await denied("select public.academy_moderate_report('"+post+"','hide')",'member cannot hide posts through RPC');
await db.exec('reset role');await db.query("insert into academy_private.moderators(user_id) values ($1)",[c]);
await role('authenticated',c,'{"is_anonymous":false}');
check((await db.query('select public.academy_moderator_status() as allowed')).rows[0].allowed===true,'approved moderator recognized');
const queue=(await db.query('select * from public.academy_moderation_queue()')).rows;
check(queue.length===1&&queue[0].reason==='spam','moderator reads reported post');
await denied("update academy_posts set hidden=true",'moderator cannot directly change hidden flags');
await denied("select public.academy_moderate_report('"+queue[0].report_id+"','invalid')",'unknown action rejected');
check((await db.query("select public.academy_moderate_report($1,'hide') as ok",[queue[0].report_id])).rows[0].ok===true,'moderator hides post');
check((await db.query("select public.academy_moderate_report($1,'hide') as ok",[queue[0].report_id])).rows[0].ok===false,'duplicate processing refused');
check((await db.query('select * from public.academy_moderation_queue()')).rows.length===0,'processed report leaves queue');
await role('authenticated',a,'{"is_anonymous":false}');
check((await db.query('select id from academy_posts where id=$1',[post])).rows.length===0,'hidden post invisible to author');
await db.exec('reset role');
check((await db.query('select action from academy_private.moderation_audit')).rows[0].action==='hide','audit written');
await db.close();
