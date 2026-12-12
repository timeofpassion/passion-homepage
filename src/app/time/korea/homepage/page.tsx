import ProductPage, { type ProductPageProps } from "../../_components/ProductPage";
import { serviceMetadata } from "../../_components/MarketingServicePage";

const product: ProductPageProps = {
  title: "병원 홈페이지 제작",
  path: "/time/korea/homepage",
  media: "owned",
  description: "병원 홈페이지 제작은 진료 안내와 상담 동선을 PC·폰에 맞게 만들고, 유지보수와 네이버·구글 검색 등록까지 연결하는 서비스입니다. 홈페이지를 새로 만들거나 오래된 화면과 나라별 상담 단추를 정비하려는 병원에 필요합니다.",
  services: [
    { title: "진료 안내와 화면 제작", description: "진료 항목, 의료진 소개, 오시는 길을 방문자가 찾는 순서에 맞춰 구성합니다." },
    { title: "PC·폰 반응형 홈페이지 제작", description: "화면 너비에 따라 글과 이미지를 배치하고, 폰에서도 상담 단추를 누르기 쉽게 만듭니다." },
    { title: "네이버·구글 검색 등록", description: "페이지 제목과 설명, 사이트맵을 정리하고 네이버·구글에 사이트를 등록합니다." },
    { title: "나라별 상담 단추 연결", description: "국내 카카오, 일본·대만 LINE, 영미권 WhatsApp 등 병원이 사용하는 상담 채널로 연결합니다." },
    { title: "운영 중 유지보수", description: "진료 안내와 의료진 정보의 변경을 반영하고, 상담 링크와 화면의 오류를 점검합니다." },
  ],
  steps: [
    { title: "자료와 동선 확인", description: "기존 사이트와 진료 자료, 연결할 상담 계정을 확인합니다." },
    { title: "구성·화면 협의", description: "메뉴와 페이지별 내용을 정하고 PC·폰 화면 구성을 맞춥니다." },
    { title: "제작·연결 점검", description: "반응형 화면을 제작하고 카카오·LINE·WhatsApp 단추의 연결을 확인합니다." },
    { title: "검색 등록·유지보수", description: "네이버·구글 등록을 진행하고 이후 수정할 내용과 관리 범위를 정합니다." },
  ],
  faq: [
    { q: "기존 홈페이지가 있어도 의뢰할 수 있나요?", a: "현재 메뉴와 자료를 먼저 확인합니다. 그대로 옮길 내용과 다시 구성할 화면을 나눠 개편 범위를 정합니다." },
    { q: "폰에서도 같은 내용을 볼 수 있나요?", a: "반응형으로 제작해 PC와 폰에서 같은 진료 정보를 확인하도록 구성합니다. 화면 폭에 맞춰 메뉴와 상담 단추의 배치를 조정합니다." },
    { q: "네이버·구글 검색 등록도 맡아주나요?", a: "사이트 소유 확인과 사이트맵 제출 등 등록 작업을 함께 진행합니다. 검색 결과의 반영 시점과 순위는 각 검색 서비스가 결정합니다." },
    { q: "외국인 환자가 쓰는 상담 채널도 연결하나요?", a: "병원에서 사용하는 LINE과 WhatsApp 계정을 받아 나라별 상담 단추를 연결합니다. 국내 방문자는 카카오 상담으로 이어지도록 구성할 수 있습니다." },
    { q: "제작 후 진료 시간이나 의료진 정보는 어떻게 바꾸나요?", a: "변경할 자료를 전달받아 유지보수 범위에 따라 반영합니다. 자주 바꾸는 항목과 확인 담당자를 제작 단계에서 정합니다." },
  ],
};

export const metadata = serviceMetadata("병원 홈페이지 제작 — 반응형 · 검색 등록까지 | 열정의시간", product.description, product.path, ["병원 홈페이지 제작", "반응형 홈페이지 제작"]);

export default function HomepageProductPage() {
  return <ProductPage {...product} />;
}
