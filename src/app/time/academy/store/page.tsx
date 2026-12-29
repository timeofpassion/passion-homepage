import type {Metadata} from "next";
import BookGrid from "../BookGrid";
import styles from "../academy.module.css";
export const metadata:Metadata={title:"전자책",robots:{index:false,follow:false}};
export default function Store(){return <><div className={styles.pageHeading}><h1>실무 전자책</h1><p>마케팅 실무를 직접 적용할 수 있는 열정의시간의 가이드입니다. 현재 상품 검수 및 판매 준비 중입니다.</p></div><BookGrid filterable/></>;}
