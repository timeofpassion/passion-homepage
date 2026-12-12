import ProductPage, { type ProductPageProps } from "../../_components/ProductPage";
import { serviceMetadata } from "../../_components/MarketingServicePage";

const product: ProductPageProps = {
  title: "병원 유튜브 · 숏폼 · SNS 운영",
  path: "/time/korea/video",
  media: "owned",
  description: "병원 유튜브·숏폼·SNS 운영은 원장 인터뷰 풀 영상과 파생 쇼츠, 별도로 기획한 짧은 영상을 만들어 채널에 발행하는 서비스입니다. 진료 설명을 영상으로 전하고 유튜브·인스타그램·페이스북·틱톡의 업로드를 이어가려는 병원에 필요합니다.",
  services: [
    { title: "원장 인터뷰 풀 영상", description: "설명할 진료 주제와 질문을 준비하고 원장의 답변이 한 흐름으로 이어지도록 촬영·편집합니다." },
    { title: "풀 영상에서 파생 쇼츠", description: "인터뷰의 핵심 질문을 골라 짧은 영상으로 재구성하고, 앞뒤 맥락이 빠지지 않게 자막을 다듬습니다." },
    { title: "별도로 기획하는 쇼츠", description: "자주 묻는 질문이나 진료 안내를 짧은 형식에 맞춰 기획하고 촬영할 내용을 준비합니다." },
    { title: "유튜브·SNS 업로드", description: "유튜브, 인스타그램, 페이스북, 틱톡의 형식에 맞춰 영상과 게시 문구를 정리하고 업로드합니다." },
  ],
  steps: [
    { title: "주제·질문 기획", description: "원장이 설명할 내용과 채널별로 전달할 질문을 선정합니다." },
    { title: "촬영·편집", description: "인터뷰 풀 영상과 기획 쇼츠를 제작하고 병원의 내용 확인을 받습니다." },
    { title: "쇼츠 재구성·발행", description: "풀 영상에서 파생 쇼츠를 만들고 채널별 일정에 맞춰 게시합니다." },
    { title: "반응 확인·다음 기획", description: "시청 흐름과 댓글의 질문을 살펴 다음 촬영 주제에 반영합니다." },
  ],
  faq: [
    { q: "병원 유튜브는 긴 영상과 쇼츠 중 무엇부터 만드나요?", a: "설명에 필요한 분량과 촬영 여건을 먼저 봅니다. 충분한 설명이 필요한 주제는 인터뷰 풀 영상으로 만들고 핵심 질문을 쇼츠로 나눌 수 있습니다." },
    { q: "파생 쇼츠와 기획 쇼츠는 어떻게 다른가요?", a: "파생 쇼츠는 이미 촬영한 풀 영상에서 주제를 골라 재편집합니다. 기획 쇼츠는 처음부터 짧은 영상에 맞는 질문과 장면을 준비해 제작합니다." },
    { q: "유튜브 대행에 업로드도 포함되나요?", a: "협의한 채널의 업로드와 게시 문구 정리를 함께 맡습니다. 유튜브 외에 인스타그램·페이스북·틱톡의 운영 범위도 사전에 정합니다." },
    { q: "같은 영상을 모든 SNS에 그대로 올리나요?", a: "원본을 활용하되 채널별 화면 비율과 길이, 자막 배치를 확인합니다. 게시 문구도 각 채널에서 내용을 이해하기 쉽게 조정합니다." },
    { q: "촬영 전에 병원이 준비할 자료는 무엇인가요?", a: "알리고 싶은 진료 주제와 반복되는 상담 질문, 촬영 가능한 일정을 알려주세요. 이를 바탕으로 인터뷰 질문과 필요한 장면을 정리합니다." },
  ],
};

export const metadata = serviceMetadata("병원 유튜브 · 숏폼 · SNS 운영 | 열정의시간", product.description, product.path, ["병원 유튜브", "유튜브 대행"]);

export default function VideoProductPage() {
  return <ProductPage {...product} />;
}
