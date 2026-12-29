import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { academyConfig, academyBase } from "./community-config";

export async function communityClient() {
  const cfg = academyConfig();
  if (!cfg) return null;
  const jar = await cookies();
  return createServerClient(cfg.url, cfg.key, {
    cookieOptions: { name: "passion-academy-session", path: academyBase, secure: true, httpOnly: true, sameSite: "lax" },
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => { for (const {name,value,options} of list) jar.set(name,value,{...options,path:academyBase,secure:true,httpOnly:true,sameSite:"lax"}); },
    },
    global: {fetch: (input, init) => fetch(input,{...init,cache:"no-store"})},
  });
}
export async function memberSession(client: NonNullable<Awaited<ReturnType<typeof communityClient>>>) {
  const {data:{user},error} = await client.auth.getUser();
  if (error || !user || user.is_anonymous) return null;
  const result = await client.from("academy_profiles").select("id,nickname,consent_version").eq("id",user.id).maybeSingle();
  if(result.error) throw new Error("profile unavailable");
  return {id:user.id, profile:result.data};
}
