export const academyApi="/time/academy/api/";
export async function api<T>(path:string,body?:unknown):Promise<T>{
 const r=await fetch(academyApi+path,{cache:"no-store",...(body===undefined?{}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})});
 const json=await r.json();
 if(!r.ok)throw new Error(json.error??"요청에 실패했습니다.");
 return json as T;
}
export type Session={signedIn:boolean;moderator?:boolean;profile:{nickname:string;consent_version:string}|null};
