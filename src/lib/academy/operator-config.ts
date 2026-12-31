import "server-only";
export function operatorConfig(){
 const url=process.env.ACADEMY_SUPABASE_URL,key=process.env.ACADEMY_SUPABASE_PUBLISHABLE_KEY,site=process.env.ACADEMY_SITE_URL;
 const email=process.env.ACADEMY_OPERATOR_EMAIL?.trim().toLowerCase();
 if(process.env.ACADEMY_OPERATOR_ENABLED!=="true"||process.env.ACADEMY_SUPABASE_PROJECT_REF!=="fzhylqegspvtdwfjlatw"||!url||!key?.startsWith("sb_publishable_")||!site||!email)return null;
 try{if(new URL(url).origin!=="https://fzhylqegspvtdwfjlatw.supabase.co"||new URL(site).origin!=="https://www.timeofpassion.com")return null;}catch{return null;}
 return {url,key,site:new URL(site).origin,email};
}
