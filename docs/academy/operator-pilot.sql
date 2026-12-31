-- Private operator profiles, separate from public member consent.
begin;
create table academy_private.operator_profiles (
 user_id uuid primary key references academy_private.moderators(user_id) on delete cascade,
 display_name text not null check(char_length(btrim(display_name)) between 2 and 40),
 updated_at timestamptz not null default now()
);
alter table academy_private.operator_profiles enable row level security;
revoke all on academy_private.operator_profiles from public,anon,authenticated;
create function academy_private.is_operator() returns boolean
language sql stable security definer set search_path=''
as $$
 select (select auth.uid()) is not null and coalesce((select auth.jwt())->>'is_anonymous','false')='false'
 and exists(select 1 from academy_private.operator_profiles p
 join academy_private.moderators m on m.user_id=p.user_id join auth.users u on u.id=p.user_id
 where p.user_id=(select auth.uid()) and u.email_confirmed_at is not null)
$$;
-- Preserve the existing member-moderator path; add only explicitly provisioned internal operators.
create or replace function academy_private.is_moderator() returns boolean
language sql stable security definer set search_path=''
as $$
 select academy_private.is_operator() or (academy_private.is_member() and exists(select 1 from academy_private.moderators where user_id=(select auth.uid())))
$$;
create function academy_private.operator_dashboard() returns jsonb
language plpgsql stable security definer set search_path=''
as $$
declare result jsonb;
begin
 if not academy_private.is_operator() then raise exception 'ACADEMY_OPERATOR_REQUIRED' using errcode='42501'; end if;
 select jsonb_build_object(
 'displayName',p.display_name,
 'members',(select count(*) from public.academy_profiles),
 'posts',(select count(*) from public.academy_posts where not hidden),
 'reports',(select count(*) from public.academy_reports where resolved_at is null),
 'products',(select count(*) from academy_private.sale_products),
 'saleEnabled',(select count(*) from academy_private.sale_products where sale_enabled),
 'orders',(select count(*) from public.academy_orders),
 'paidOrders',(select count(*) from public.academy_orders where status='paid')
 ) into result from academy_private.operator_profiles p where p.user_id=(select auth.uid());
 return result;
end
$$;
create function academy_private.update_operator_profile(p_name text) returns boolean
language plpgsql security definer set search_path=''
as $$
begin
 if not academy_private.is_operator() then raise exception 'ACADEMY_OPERATOR_REQUIRED' using errcode='42501'; end if;
 if p_name is null or char_length(btrim(p_name)) not between 2 and 40 then raise exception 'ACADEMY_INVALID_NAME' using errcode='22023'; end if;
 update academy_private.operator_profiles set display_name=btrim(p_name),updated_at=now() where user_id=(select auth.uid());
 return found;
end
$$;
create function public.academy_operator_dashboard() returns jsonb
language sql stable security invoker set search_path='' as $$select academy_private.operator_dashboard()$$;
create function public.academy_update_operator_profile(p_name text) returns boolean
language sql security invoker set search_path='' as $$select academy_private.update_operator_profile(p_name)$$;
revoke all on function academy_private.is_operator(),academy_private.operator_dashboard(),academy_private.update_operator_profile(text),public.academy_operator_dashboard(),public.academy_update_operator_profile(text) from public,anon,authenticated;
grant execute on function academy_private.is_operator(),academy_private.operator_dashboard(),academy_private.update_operator_profile(text),public.academy_operator_dashboard(),public.academy_update_operator_profile(text) to authenticated;
commit;
