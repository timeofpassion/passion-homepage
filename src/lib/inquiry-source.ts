// 문의가 어느 글을 보고, 어디를 거쳐 왔는지 — 「채널:글이름」 꼬리표 하나로 만든다. 예) search:line-qr · column:line-qr · instagram
// 이 탭을 닫으면 사라지는 자리(sessionStorage)에 채널과 글 이름만 둔다. 검색어·주소 전체·개인을 알아볼 값은 남기지 않는다.
// 받는 쪽(인트라넷)이 모양을 다시 확인하고, 모르는 값이면 「출처 모름」으로 저장한다.

type Seen = { channel: string | null; slug: string | null };

const KEY = "inquiry_source";
const SHAPE = /^[a-z]{3,10}(?::[a-z0-9]+(?:-[a-z0-9]+)*)?$/;

const UTM: Record<string, string> = {
  naver: "naver", naverblog: "naver",
  instagram: "instagram", ig: "instagram",
  threads: "threads", facebook: "facebook", fb: "facebook",
  youtube: "youtube", kakao: "kakao", line: "line",
};

// 위에서부터 먼저 맞는 것. 네이버는 블로그 글과 검색 결과를 나눈다.
const HOSTS: [RegExp, string][] = [
  [/(^|\.)blog\.naver\.com$/, "naver"],
  [/(^|\.)search\.(naver|daum)\.(com|net)$/, "search"],
  [/^(www\.)?google\.[a-z.]+$/, "search"],
  [/^(www\.)?bing\.com$/, "search"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)threads\.(com|net)$/, "threads"],
  [/(^|\.)facebook\.com$/, "facebook"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)kakao\.com$/, "kakao"],
  [/(^|\.)line\.me$/, "line"],
];

/** 우리 글에 붙인 표시(utm_source)가 먼저, 없으면 바로 앞 사이트 이름. 모르면 null */
export function channelOf(search: string, referrer: string): string | null {
  const utm = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase() ?? "";
  if (Object.hasOwn(UTM, utm)) return UTM[utm];
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return HOSTS.find(([re]) => re.test(host))?.[1] ?? null;
  } catch {
    return null;
  }
}

export const articleOf = (path: string): string | null => /^\/time\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/.exec(path)?.[1] ?? null;

/** 새로 들어왔을 때 — 채널을 알면 그것부터 다시 적는다. 같은 채널에서 새로고침한 것이면 보던 글을 지우지 않는다. */
export function onEnter(prev: Seen, channel: string | null, slug: string | null): Seen {
  if (channel && (channel !== prev.channel || slug)) return { channel, slug };
  return onView(prev, slug);
}

/** 사이트 안에서 옮겨 다닐 때 — 처음 읽은 글을 남긴다(그 글을 보고 온 것으로 본다). */
export const onView = (prev: Seen, slug: string | null): Seen => (prev.slug || !slug ? prev : { ...prev, slug });

export const sourceTag = ({ channel, slug }: Seen): string | undefined =>
  slug ? `${channel ?? "column"}:${slug}` : (channel ?? undefined);

/** 서버에서 받은 값 확인 — 모양이 다르면 보내지 않는다 */
export const cleanSource = (raw: unknown): string | undefined =>
  typeof raw === "string" && raw.length <= 80 && SHAPE.test(raw) ? raw : undefined;

let memory: Seen = { channel: null, slug: null };
let entered = false;

function read(): Seen {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (v) return { channel: typeof v.channel === "string" ? v.channel : null, slug: typeof v.slug === "string" ? v.slug : null };
  } catch {
    // 저장이 막힌 브라우저 — 이 창에서 기억한 값만 쓴다
  }
  return memory;
}

/** 화면이 바뀔 때마다 부른다 */
export function rememberSource(path: string) {
  const slug = articleOf(path);
  memory = entered ? onView(read(), slug) : onEnter(read(), channelOf(window.location.search, document.referrer), slug);
  entered = true;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    // 위와 같다
  }
}

/** 문의를 보낼 때 함께 싣는 값. 모르면 undefined — JSON 에서 빠진다 */
export const inquirySource = () => cleanSource(sourceTag(read()));
