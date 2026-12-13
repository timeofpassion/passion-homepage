"use client";

import { useState } from "react";
import { TIME } from "@/data/identity";
import { countryMenus, type CountryId } from "@/data/nav";
import styles from "./Proof.module.css";

export default function KakaoCountryPick({ defaultCountry = "korea" }: { defaultCountry?: CountryId }) {
  const [selected, setSelected] = useState<CountryId[]>([defaultCountry]);
  const [copied, setCopied] = useState(false);

  function toggle(id: CountryId) {
    setSelected((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
    setCopied(false);
  }

  function consult() {
    const names = countryMenus.filter(({ id }) => selected.includes(id)).map(({ label }) => label);
    if (!names.length) return;
    setCopied(false);
    // 복사를 먼저 시작한다(새 창이 뜨면 이 창이 포커스를 잃어 복사가 막힐 수 있다). 복사 실패와 무관하게 상담은 연다.
    try {
      void navigator.clipboard.writeText(`${names.join("·")} 마케팅 상담을 원합니다.`)
        .then(() => setCopied(true)).catch(() => setCopied(false));
    } catch {
      setCopied(false);
    }
    window.open(TIME.kakaoChat, "_blank", "noopener,noreferrer");
  }

  return (
    <div className={`${styles.section} ${styles.picker}`}>
      <fieldset>
        <legend>어느 나라부터?</legend>
        <div className={styles.chips}>{countryMenus.map(({ id, label }) => (
          <button key={id} type="button" className={styles.chip} aria-pressed={selected.includes(id)} onClick={() => toggle(id)}>{label}</button>
        ))}</div>
      </fieldset>
      <button type="button" className={styles.kakao} onClick={consult} disabled={!selected.length}>카톡으로 상담하기</button>
      <p className={styles.status} role="status" aria-live="polite">{copied ? "문구를 복사했어요. 카톡 창에 붙여 넣어 보내 주세요." : ""}</p>
    </div>
  );
}
