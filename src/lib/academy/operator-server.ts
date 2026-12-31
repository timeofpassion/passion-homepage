import "server-only";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {operatorConfig} from "./operator-config";
export async function operatorClient(){
 const config=operatorConfig();if(!config)return null;
 const jar=await cookies();
 return createServerClient(config.url,config.key,{
  cookieOptions:{name:"passion-academy-operator",path:"/time/academy",secure:true,httpOnly:true,sameSite:"lax"},
  cookies:{getAll:()=>jar.getAll(),setAll:list=>{for(const {name,value,options} of list)jar.set(name,value,{...options,path:"/time/academy",secure:true,httpOnly:true,sameSite:"lax"});}},
  global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store"})}
 });
}
export async function operatorSession(client:NonNullable<Awaited<ReturnType<typeof operatorClient>>>){
 const cfg=operatorConfig();if(!cfg)return null;
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user||user.is_anonymous||!user.email_confirmed_at||user.email?.toLowerCase()!==cfg.email)return null;
 const {data,error:rpcError}=await client.rpc("academy_operator_dashboard");
 if(rpcError||!data||typeof data!=="object")return null;
 return data;
}
