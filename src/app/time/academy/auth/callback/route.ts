import { NextRequest, NextResponse } from "next/server";
import { academyBase, academyConfig } from "@/lib/academy/community-config";
import { communityClient } from "@/lib/academy/community-server";
export const dynamic="force-dynamic";
export async function GET(req:NextRequest){
  const cfg=academyConfig(), origin=cfg?.site??req.nextUrl.origin;
  const fail=()=>NextResponse.redirect(origin+academyBase+"/auth?status=failed");
  if(!cfg)return fail();
  const client=await communityClient();if(!client)return fail();
  const code=req.nextUrl.searchParams.get("code"), token_hash=req.nextUrl.searchParams.get("token_hash");
  if(code){const {error}=await client.auth.exchangeCodeForSession(code);if(error)return fail();}
  else if(token_hash){const {error}=await client.auth.verifyOtp({token_hash,type:"email"});if(error)return fail();}
  else return fail();
  const result=NextResponse.redirect(origin+academyBase+"/auth");
  result.headers.set("Cache-Control","private, no-store");return result;
}
