import styles from "../academy.module.css";
export default function Auth(){return <><h1 className={styles.title}>회원가입·로그인</h1><div className={styles.panel}><p>아직 인증 서비스가 설정되지 않았습니다. 개인정보를 입력하거나 수집하지 않습니다.</p>{["카카오","네이버","구글","이메일"].map(provider=><button key={provider} disabled type="button">{provider}로 시작하기 (연동 전)</button>)}</div></>;}
