import ProductPage, { type ProductPageProps } from "../../_components/ProductPage";
import { serviceMetadata } from "../../_components/MarketingServicePage";

const product: ProductPageProps = {
  title: "병원 블로그 · 칼럼 마케팅",
  path: "/time/korea/blog",
  media: "owned",
  description: "병원 블로그 마케팅은 진료에 관한 질문을 원고로 풀어 블로그와 홈페이지 칼럼에 싣고, 네이버·구글·AI 검색이 읽을 수 있도록 정리하는 서비스입니다. 원장의 설명을 꾸준한 글로 남기고 싶지만 원고 제작과 발행을 맡기기 어려운 병원에 필요합니다.",
  services: [
    { title: "환자 질문에 답하는 블로그 원고", description: "상담에서 반복되는 질문과 진료 내용을 바탕으로 글의 주제와 설명 순서를 잡습니다." },
    { title: "원장 영상 기반 원고", description: "원장 인터뷰나 설명 영상을 글로 정리하고, 진료 의도와 용어를 확인받아 다듬습니다." },
    { title: "홈페이지 칼럼 연동", description: "블로그에서 다룬 주제를 홈페이지 칼럼의 구성에 맞춰 편집하고 관련 진료 안내로 연결합니다." },
    { title: "검색 색인 정비", description: "네이버·구글과 AI 검색의 색인을 위해 제목, 소제목, 질문·답변 구조와 홈페이지의 수집 가능 여부를 점검합니다." },
    { title: "의료광고 규정 점검", description: "발행 전에 원고의 표현과 근거 자료를 살피고, 병원 확인이 필요한 부분을 모아 검토합니다." },
  ],
  steps: [
    { title: "질문·영상 수집", description: "진료별 질문과 원장 영상을 받아 글로 설명할 주제를 고릅니다." },
    { title: "원고 작성·확인", description: "초안을 작성한 뒤 진료 내용과 의료광고 표현을 병원과 확인합니다." },
    { title: "채널별 편집·발행", description: "블로그와 홈페이지 칼럼의 독자 흐름에 맞춰 편집해 발행합니다." },
    { title: "색인·내용 점검", description: "검색 수집 상태와 바뀐 진료 정보를 살피고 다음 원고에 반영합니다." },
  ],
  faq: [
    { q: "병원 블로그에는 어떤 글을 쓰나요?", a: "진료를 알아보는 사람이 실제로 궁금해하는 내용을 다룹니다. 병원에서 설명할 수 있는 진료 범위와 자료를 확인한 뒤 주제를 정합니다." },
    { q: "원장이 직접 글을 써야 하나요?", a: "인터뷰 영상이나 설명 자료를 원고의 출발점으로 사용할 수 있습니다. 완성 전에는 원장이 진료 내용과 표현을 확인하는 과정이 필요합니다." },
    { q: "블로그 글을 홈페이지 칼럼에도 실을 수 있나요?", a: "같은 주제를 홈페이지의 메뉴와 진료 안내에 맞게 다시 편집합니다. 문단을 그대로 옮기기보다 각 채널에서 읽는 순서와 관련 링크를 조정합니다." },
    { q: "AI 검색에도 글이 나타나나요?", a: "검색이 내용을 읽기 쉽도록 질문·답변 구조와 수집 환경을 정리합니다. 색인 여부와 AI 답변의 인용은 해당 서비스가 판단합니다." },
    { q: "발행 전에 의료광고 표현도 살펴보나요?", a: "원고의 단정적인 문장과 근거가 필요한 표현을 점검합니다. 수정할 부분을 병원과 확인하고 필요한 검토 절차를 거쳐 발행합니다." },
  ],
};

export const metadata = serviceMetadata("병원 블로그 · 칼럼 마케팅 | 열정의시간", product.description, product.path, ["병원 블로그", "병원 블로그 마케팅"]);

export default function BlogProductPage() {
  return <ProductPage {...product} />;
}
