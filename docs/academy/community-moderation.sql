-- Dedicated Academy project only. No moderator is provisioned here.
begin;
create table academy_private.moderators (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table academy_private.write_buckets (
 actor uuid not null references auth.users(id) on delete cascade,
 action text not null,
 bucket_start timestamptz not null,
 attempts integer not null check (attempts > 0),
 primary key(actor,action,bucket_start)
);
create table academy_private.moderation_audit (
 id uuid primary key default gen_random_uuid(),
 moderator_id uuid not null,
 report_id uuid not null,
 post_id uuid not null,
 action text not null check(action in ('hide','dismiss')),
 created_at timestamptz not null default now()
);
revoke all on academy_private.moderators,academy_private.write_buckets,academy_private.moderation_audit from public,anon,authenticated;
alter table academy_private.moderators enable row level security;
alter table academy_private.write_buckets enable row level security;
alter table academy_private.moderation_audit enable row level security;
create index academy_reports_pending_idx on public.academy_reports(created_at,id) where resolved_at is null;

create function academy_private.enforce_write_limit() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
 actor_id uuid := auth.uid();
 max_writes integer;
 bucket timestamptz := pg_catalog.date_bin(interval '10 minutes',pg_catalog.clock_timestamp(),timestamptz '2000-01-01 00:00:00+00');
 total integer;
begin
 if actor_id is null or not academy_private.is_member() then raise exception 'ACADEMY_AUTH_REQUIRED' using errcode='42501'; end if;
 max_writes := case TG_TABLE_NAME when 'academy_posts' then 5 when 'academy_comments' then 20 when 'academy_reports' then 5 else 0 end;
 if max_writes=0 then raise exception 'ACADEMY_INVALID_ACTION' using errcode='42501'; end if;
 delete from academy_private.write_buckets where actor=actor_id and bucket_start<bucket-interval '1 day';
 insert into academy_private.write_buckets(actor,action,bucket_start,attempts)
 values(actor_id,TG_TABLE_NAME,bucket,1)
 on conflict(actor,action,bucket_start) do update set attempts=academy_private.write_buckets.attempts+1
 returning attempts into total;
 if total>max_writes then raise exception 'ACADEMY_RATE_LIMIT' using errcode='P0001'; end if;
 return new;
end
$$;
revoke all on function academy_private.enforce_write_limit() from public,anon,authenticated;
create trigger academy_post_write_limit before insert on public.academy_posts for each row execute function academy_private.enforce_write_limit();
create trigger academy_comment_write_limit before insert on public.academy_comments for each row execute function academy_private.enforce_write_limit();
create trigger academy_report_write_limit before insert on public.academy_reports for each row execute function academy_private.enforce_write_limit();

create function academy_private.is_moderator() returns boolean
language sql stable security definer set search_path = ''
as $$
 select academy_private.is_member() and exists(select 1 from academy_private.moderators where user_id=(select auth.uid()))
$$;
create function academy_private.moderation_queue() returns table(report_id uuid,post_id uuid,title text,body text,reason text,reported_at timestamptz,hidden boolean)
language plpgsql stable security definer set search_path = ''
as $$
begin
 if not academy_private.is_moderator() then raise exception 'ACADEMY_MODERATOR_REQUIRED' using errcode='42501'; end if;
 return query select r.id,p.id,p.title,p.body,r.reason,r.created_at,p.hidden
 from public.academy_reports r join public.academy_posts p on p.id=r.post_id
 where r.resolved_at is null order by r.created_at,r.id limit 50;
end
$$;
create function academy_private.moderate_report(p_report_id uuid,p_action text) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare target uuid;
begin
 if not academy_private.is_moderator() then raise exception 'ACADEMY_MODERATOR_REQUIRED' using errcode='42501'; end if;
 if p_action is null or p_action not in ('hide','dismiss') then raise exception 'ACADEMY_INVALID_ACTION' using errcode='22023'; end if;
 select r.post_id into target from public.academy_reports r where r.id=p_report_id and r.resolved_at is null for update;
 if target is null then return false; end if;
 if p_action='hide' then update public.academy_posts set hidden=true where id=target; end if;
 update public.academy_reports set resolved_at=now() where id=p_report_id;
 insert into academy_private.moderation_audit(moderator_id,report_id,post_id,action) values(auth.uid(),p_report_id,target,p_action);
 return true;
end
$$;
-- Public RPC wrappers run as caller. Only the guarded private functions elevate privileges.
create function public.academy_moderator_status() returns boolean
language sql stable security invoker set search_path = ''
as $$ select academy_private.is_moderator() $$;
create function public.academy_moderation_queue() returns table(report_id uuid,post_id uuid,title text,body text,reason text,reported_at timestamptz,hidden boolean)
language sql stable security invoker set search_path = ''
as $$ select * from academy_private.moderation_queue() $$;
create function public.academy_moderate_report(p_report_id uuid,p_action text) returns boolean
language sql security invoker set search_path = ''
as $$ select academy_private.moderate_report(p_report_id,p_action) $$;
revoke all on function academy_private.is_moderator(),academy_private.moderation_queue(),academy_private.moderate_report(uuid,text),public.academy_moderator_status(),public.academy_moderation_queue(),public.academy_moderate_report(uuid,text) from public,anon,authenticated;
grant execute on function academy_private.is_moderator(),academy_private.moderation_queue(),academy_private.moderate_report(uuid,text),public.academy_moderator_status(),public.academy_moderation_queue(),public.academy_moderate_report(uuid,text) to authenticated;
commit;
