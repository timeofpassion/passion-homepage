import { NextRequest, NextResponse } from "next/server";
import { academyBase, academyConfig, isMemberBoard, type AcademyProvider } from "@/lib/academy/community-config";
import { communityClient, memberSession } from "@/lib/academy/community-server";

export const dynamic = "force-dynamic";
const response = (body: unknown, status=200) => NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow"}});
const failure = (error:string,status:number)=>response({error},status);
const writeFailure=(error:{code?:string;message?:string},fallback:string)=>error.code==="P0001"&&error.message==="ACADEMY_RATE_LIMIT"?failure("작성 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.",429):failure(fallback,400);
const uuid = (value: unknown): value is string => typeof value==="string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
function validText(v:unknown,min:number,max:number):v is string {return typeof v==="string" && v.trim().length>=min && v.trim().length<=max;}
type Context={params:Promise<{action:string}>};

export async function GET(req:NextRequest,{params}:Context){
  const action=(await params).action, cfg=academyConfig();
  if(action==="config") return response({enabled:!!cfg,providers:cfg?.providers??[],terms:cfg?.terms,privacy:cfg?.privacy});
  if(!cfg) return failure("커뮤니티 정식 오픈 준비 중입니다.",503);
  try{
    const client=await communityClient(); if(!client) return failure("준비 중",503);
    const session=await memberSession(client);
    if(action==="session"){
      const moderator=session?.profile?.consent_version===cfg.consent?(await client.rpc("academy_moderator_status")).data===true:false;
      return response({signedIn:!!session,profile:session?.profile??null,moderator});
    }
    if(!session) return failure("로그인이 필요합니다.",401);
    if(!session.profile || session.profile.consent_version!==cfg.consent) return failure("회원 설정을 먼저 완료해 주세요.",403);
    if(action==="purchases"){
      const {data,error}=await client.from("academy_orders").select("id,product_slug,product_title,amount_krw,status,created_at,paid_at").order("created_at",{ascending:false}).limit(100);
      return error?failure("구매 내역을 불러올 수 없습니다.",503):response({orders:data??[]});
    }
    if(action==="moderation"){
      const {data,error}=await client.rpc("academy_moderation_queue");
      if(error)return failure("신고 관리 권한이 없거나 연결할 수 없습니다.",error.code==="42501"?403:503);
      return response({reports:data??[]});
    }
    if(action==="posts"){
      const board=req.nextUrl.searchParams.get("board")??"all";
      if(board!=="all"&&!isMemberBoard(board)) return failure("잘못된 게시판입니다.",400);
      const search=(req.nextUrl.searchParams.get("q")??"").trim().slice(0,100);
      const page=Math.min(100,Math.max(0,Number.parseInt(req.nextUrl.searchParams.get("page")??"0",10)||0));
      let query=client.from("academy_posts").select("id,board,title,created_at,author:academy_profiles(nickname),academy_comments(count)").order("created_at",{ascending:false}).order("id",{ascending:false}).range(page*20,page*20+20);
      if(board!=="all") query=query.eq("board",board);
      if(search) query=query.ilike("title","%"+search.replace(/[\\%_]/g,"\\$&")+"%");
      const {data,error}=await query; if(error) return failure("게시글 조회 실패",503);
      return response({posts:(data??[]).slice(0,20),hasMore:(data??[]).length>20});
    }
    if(action==="post"){
      const id=req.nextUrl.searchParams.get("id");
      if(!uuid(id)) return failure("잘못된 게시글",400);
      const {data:post,error}=await client.from("academy_posts").select("id,board,title,body,created_at,author:academy_profiles(nickname),author_id").eq("id",id).maybeSingle();
      if(error||!post) return failure("게시글을 찾을 수 없습니다.",404);
      const {data:comments,error:commentError}=await client.from("academy_comments").select("id,body,created_at,author:academy_profiles(nickname),author_id").eq("post_id",id).order("created_at").limit(100);
      if(commentError) return failure("댓글 조회 실패",503);
      return response({post:{...post,owned:post.author_id===session.id,author_id:undefined},comments:(comments??[]).map(c=>({...c,owned:c.author_id===session.id,author_id:undefined}))});
    }
    return failure("지원하지 않는 요청입니다.",404);
  }catch{return failure("일시적으로 연결할 수 없습니다.",503);}
}
export async function POST(req:NextRequest,{params}:Context){
  const action=(await params).action,cfg=academyConfig();
  if(!cfg) return failure("커뮤니티 정식 오픈 준비 중입니다.",503);
  if(req.headers.get("origin")!==cfg.site || req.headers.get("content-type")?.split(";")[0]!=="application/json")return failure("허용되지 않은 요청입니다.",403);
  if(Number(req.headers.get("content-length")??0)>40000) return failure("요청이 너무 큽니다.",413);
  try {
    const raw=await req.text(); if(raw.length>40000)return failure("요청이 너무 큽니다.",413);
    const body=JSON.parse(raw); if(!body||typeof body!=="object")return failure("잘못된 요청입니다.",400);
    const client=await communityClient(); if(!client)return failure("준비 중",503);
    if(action==="login"){
      const provider=body.provider as AcademyProvider;
      if(!cfg.providers.includes(provider)||body.consent!==true) return failure("인증 방식 및 이용 동의를 확인해 주세요.",400);
      const redirectTo=cfg.site+academyBase+"/auth/callback";
      if(provider==="email"){
        if(!validText(body.email,3,254)||!/^\S+@\S+\.\S+$/.test(body.email))return failure("이메일 주소를 확인해 주세요.",400);
        const {error}=await client.auth.signInWithOtp({email:body.email.trim(),options:{emailRedirectTo:redirectTo}});
        if(error)return failure("인증 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",429);
        return response({sent:true});
      }
      const {data,error}=await client.auth.signInWithOAuth({provider:provider==="naver"?"custom:naver":provider,options:{redirectTo,skipBrowserRedirect:true}});
      if(error||!data.url)return failure("소셜 로그인 준비 상태를 확인해 주세요.",503);
      return response({url:data.url});
    }
    if(action==="logout"){await client.auth.signOut({scope:"local"});return response({ok:true});}
    const session=await memberSession(client); if(!session)return failure("로그인이 필요합니다.",401);
    if(action==="profile"){
      if(!validText(body.nickname,2,24)||body.consent!==true)return failure("닉네임 및 이용 동의를 확인해 주세요.",400);
      const update={nickname:body.nickname.trim(),consent_version:cfg.consent};
      const {error}=session.profile?await client.from("academy_profiles").update(update).eq("id",session.id):await client.from("academy_profiles").insert({id:session.id,...update});
      return error?failure("닉네임 저장에 실패했습니다.",400):response({ok:true});
    }
    if(!session.profile||session.profile.consent_version!==cfg.consent)return failure("회원 설정을 먼저 완료해 주세요.",403);
    if(action==="moderation"){
      if(!uuid(body.report_id)||!["hide","dismiss"].includes(body.action))return failure("잘못된 신고 처리 요청입니다.",400);
      const {data,error}=await client.rpc("academy_moderate_report",{p_report_id:body.report_id,p_action:body.action});
      if(error)return failure("신고 처리 권한이 없거나 요청을 처리할 수 없습니다.",error.code==="42501"?403:503);
      return data===true?response({ok:true}):failure("이미 처리됐거나 삭제된 신고입니다.",409);
    }
    if(action==="posts"){
      if(!isMemberBoard(body.board)||!validText(body.title,2,120)||!validText(body.body,2,10000))return failure("게시판·제목·내용을 확인해 주세요.",400);
      const {data,error}=await client.from("academy_posts").insert({board:body.board,title:body.title.trim(),body:body.body.trim(),author_id:session.id}).select("id").single();
      return error?writeFailure(error,"글을 저장하지 못했습니다."):response({id:data.id},201);
    }
    if(action==="comments"){
      if(!uuid(body.post_id)||!validText(body.body,1,2000))return failure("댓글 내용을 확인해 주세요.",400);
      const {error}=await client.from("academy_comments").insert({post_id:body.post_id,body:body.body.trim(),author_id:session.id});
      return error?writeFailure(error,"댓글을 저장하지 못했습니다."):response({ok:true},201);
    }
    if(action==="delete"||action==="edit"){
      if(!uuid(body.id)||!["post","comment"].includes(body.kind))return failure("잘못된 요청입니다.",400);
      const table=body.kind==="post"?"academy_posts":"academy_comments";
      if(action==="edit" && (!validText(body.body,1,body.kind==="post"?10000:2000)||(body.kind==="post"&&!validText(body.title,2,120))))return failure("내용을 확인해 주세요.",400);
      const q=action==="delete"?client.from(table).delete():client.from(table).update(body.kind==="post"?{title:body.title.trim(),body:body.body.trim()}:{body:body.body.trim()});
      const {data,error}=await q.eq("id",body.id).eq("author_id",session.id).select("id").maybeSingle();
      return error||!data?failure("수정 또는 삭제 권한이 없습니다.",403):response({ok:true});
    }
    if(action==="report"){
      if(!uuid(body.post_id)||!validText(body.reason,2,500))return failure("신고 내용을 확인해 주세요.",400);
      const {error}=await client.from("academy_reports").insert({reporter_id:session.id,post_id:body.post_id,reason:body.reason.trim()});
      return error?writeFailure(error,"이미 신고했거나 신고할 수 없는 게시글입니다."):response({ok:true},201);
    }
    return failure("지원하지 않는 요청입니다.",404);
  }catch{return failure("요청을 처리하지 못했습니다.",400);}
}
