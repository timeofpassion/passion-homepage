import type { CountryId } from "./nav";

export type WorkShot = {
  src: string;
  alt: string;
  client: string;
  what: string;
  countries: CountryId[];
};

function shot(name: string, client: string, what: string, countries: CountryId[]): WorkShot {
  return { src: `/work/${name}.jpg`, alt: `${client} ${what} 실제 작업 화면`, client, what, countries };
}

export const workShots = {
  "auvel-ko": shot("auvel-ko", "오벨피부과", "6개 언어 홈페이지(한국어)", ["korea"]),
  "auvel-ja": shot("auvel-ja", "오벨피부과", "6개 언어 홈페이지(일본어)", ["japan"]),
  "auvel-zh-TW": shot("auvel-zh-TW", "오벨피부과", "6개 언어 홈페이지(번체)", ["taiwan"]),
  "auvel-zh-CN": shot("auvel-zh-CN", "오벨피부과", "6개 언어 홈페이지(간체)", ["china"]),
  "auvel-en": shot("auvel-en", "오벨피부과", "6개 언어 홈페이지(영어)", ["global"]),
  "auvel-th": shot("auvel-th", "오벨피부과", "6개 언어 홈페이지(태국어)", []),
  "doctors-zh-TW": shot("doctors-zh-TW", "닥터스피부과", "해외 홈페이지(번체)", ["taiwan"]),
  "doctors-en": shot("doctors-en", "닥터스피부과", "해외 홈페이지(영어)", ["global"]),
  "elementtl-ko": shot("elementtl-ko", "엘레멘트티엘", "다국어 홈페이지(한국어)", ["korea"]),
  "elementtl-ja": shot("elementtl-ja", "엘레멘트티엘", "다국어 홈페이지(일본어)", ["japan"]),
  "elementtl-zh-TW": shot("elementtl-zh-TW", "엘레멘트티엘", "다국어 홈페이지(번체)", ["taiwan"]),
  "elementtl-zh-CN": shot("elementtl-zh-CN", "엘레멘트티엘", "다국어 홈페이지(간체)", ["china"]),
  "elementtl-en": shot("elementtl-en", "엘레멘트티엘", "다국어 홈페이지(영어)", ["global"]),
  "815-main": shot("815-main", "815의원", "원장 소식 칼럼", ["korea"]),
  "vc-main": shot("vc-main", "VC성형외과", "원장 칼럼 게시판", ["korea"]),
} satisfies Record<string, WorkShot>;

export const defaultWorkShots = Object.entries(workShots)
  .filter(([id]) => id !== "auvel-th" && id !== "elementtl-ko")
  .map(([, item]) => item);

export function selectWorkShots(...ids: (keyof typeof workShots)[]): WorkShot[] {
  return ids.map((id) => workShots[id]);
}
