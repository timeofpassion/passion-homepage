// 제목과 다른 정보를 담는 머리말에만 사용한다.
export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: '"Pretendard Variable", Pretendard, sans-serif',
        fontSize: "0.875rem",
        letterSpacing: 0,
        textTransform: "none",
        color: "#E7C46A",
        marginBottom: "1.4rem",
      }}
    >
      {children}
    </div>
  );
}
