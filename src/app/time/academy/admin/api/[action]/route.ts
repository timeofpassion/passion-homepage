import {NextRequest,NextResponse} from "next/server";
import {operatorConfig} from "@/lib/academy/operator-config";
import {operatorClient,operatorSession} from "@/lib/academy/operator-server";
export const dynamic="force-dynamic";
const respond=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow"}});
const fail=(error:string,status:number)=>respond({error},status);
type Context={params:Promise<{action:string}>};
const uuid=(v:unknown):v is string=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
export async function GET(_req:NextRequest,{params}:Context){
 const cfg=operatorConfig();if(!cfg)return fail("운영자 로그인 준비 중입니다.",503);
 try{
  const client=await operatorClient();if(!client)return fail("인증 설정을 확인해 주세요.",503);
  const action=(await params).action,session=await operatorSession(client);
  if(action==="session")return respond({signedIn:!!session,dashboard:session});
  if(!session)return fail("운영자 인증이 필요합니다.",401);
  if(action==="moderation"){const {data,error}=await client.rpc("academy_moderation_queue");return error?fail("신고 관리 연결 실패",503):respond({reports:data??[]});}
  return fail("지원하지 않는 요청",404);
 }catch{return fail("일시적인 연결 오류입니다.",503);}
}
export async function POST(req:NextRequest,{params}:Context){
 const cfg=operatorConfig();if(!cfg)return fail("운영자 로그인 준비 중입니다.",503);
 if(req.headers.get("origin")!==cfg.site||req.headers.get("content-type")?.split(";")[0]!=="application/json")return fail("허용되지 않은 요청입니다.",403);
 if(Number(req.headers.get("content-length")??0)>2000)return fail("요청이 너무 큽니다.",413);
 try{
  const raw=await req.text();if(raw.length>2000)return fail("요청이 너무 큽니다.",413);
  const body=JSON.parse(raw),action=(await params).action,client=await operatorClient();if(!client||!body||typeof body!=="object")return fail("잘못된 요청입니다.",400);
  if(action==="send"||action==="verify"){
   if(typeof body.email!=="string"||body.email.trim().toLowerCase()!==cfg.email)return fail("승인된 운영자 계정만 로그인할 수 있습니다.",403);
   if(action==="send"){
    const {error}=await client.auth.signInWithOtp({email:cfg.email,options:{shouldCreateUser:false,emailRedirectTo:cfg.site+"/time/academy/admin"}});
    return error?fail("인증 메일을 발송하지 못했습니다. 잠시 후 다시 시도해 주세요.",429):respond({sent:true});
   }
   if(typeof body.code!=="string"||!/^\d{6,8}$/.test(body.code))return fail("인증코드를 확인해 주세요.",400);
   const {error}=await client.auth.verifyOtp({email:cfg.email,token:body.code,type:"email"});
   if(error)return fail("인증코드가 올바르지 않거나 만료되었습니다.",401);
   if(!await operatorSession(client)){await client.auth.signOut({scope:"local"});return fail("운영자 권한이 확인되지 않았습니다.",403);}
   return respond({ok:true});
  }
  if(action==="logout"){await client.auth.signOut({scope:"local"});return respond({ok:true});}
  if(!await operatorSession(client))return fail("운영자 인증이 필요합니다.",401);
  if(action==="profile"){
   if(typeof body.name!=="string"||body.name.trim().length<2||body.name.trim().length>40)return fail("표시 이름은 2~40자로 입력해 주세요.",400);
   const {data,error}=await client.rpc("academy_update_operator_profile",{p_name:body.name.trim()});
   return error||data!==true?fail("프로필 저장 실패",503):respond({ok:true});
  }
  if(action==="moderation"){
   if(!uuid(body.report_id)||!["hide","dismiss"].includes(body.action))return fail("신고 처리 정보를 확인해 주세요.",400);
   const {data,error}=await client.rpc("academy_moderate_report",{p_report_id:body.report_id,p_action:body.action});
   return error?fail("신고 처리 실패",503):data===true?respond({ok:true}):fail("이미 처리된 신고입니다.",409);
  }
  return fail("지원하지 않는 요청",404);
 }catch{return fail("요청을 처리하지 못했습니다.",400);}
}
