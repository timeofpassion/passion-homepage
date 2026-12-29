import "server-only";
export const academyBase = "/time/academy";
export const memberBoards = ["introductions","questions","clinic","global","ai","share"] as const;
export type MemberBoard = typeof memberBoards[number];
export const isMemberBoard = (v: unknown): v is MemberBoard => typeof v === "string" && memberBoards.includes(v as MemberBoard);
export const authProviders = ["email","google","kakao","naver"] as const;
export type AcademyProvider = typeof authProviders[number];
export function academyConfig() {
  const url = process.env.ACADEMY_SUPABASE_URL;
  const projectRef = process.env.ACADEMY_SUPABASE_PROJECT_REF;
  const key = process.env.ACADEMY_SUPABASE_PUBLISHABLE_KEY;
  const site = process.env.ACADEMY_SITE_URL;
  const consent = process.env.ACADEMY_CONSENT_VERSION;
  const terms = process.env.ACADEMY_TERMS_URL, privacy = process.env.ACADEMY_PRIVACY_URL;
  if (process.env.ACADEMY_COMMUNITY_ENABLED !== "true" || !url || !projectRef || !key || !site || consent !== "2026-12-29-v1" || !terms || !privacy) return null;
  // Do not connect Academy to any of the existing intranet, CRM, or gloit projects.
  if (["wswlaxjmgktrnrtfplsm","cuheckeqewjfbodeaosd","xjcwaiqgdjtygqurnczt"].includes(projectRef) || !/^[a-z0-9]{20}$/.test(projectRef)) return null;
  try { if (new URL(url).hostname !== projectRef + ".supabase.co" || new URL(url).protocol !== "https:" || new URL(site).protocol !== "https:" || new URL(terms).protocol !== "https:" || new URL(privacy).protocol !== "https:") return null; } catch { return null; }
  // A different project and a publishable key only; deny accidental service-role configuration.
  if (!key.startsWith("sb_publishable_")) return null;
  const providers = authProviders.filter(p => (process.env.ACADEMY_AUTH_PROVIDERS ?? "").split(",").includes(p));
  return {url, key, site: new URL(site).origin, consent, terms, privacy, providers};
}
