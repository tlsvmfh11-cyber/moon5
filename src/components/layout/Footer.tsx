export default function Footer() {
  return (
    <footer className="bg-holo-dark border-t border-white/5 py-14 pb-28 md:pb-14">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-2xl font-bold mb-4 text-gray-200 tracking-tight">GANGNAM DALTO</p>
        <address className="not-italic text-gray-400 text-sm space-y-1.5 mb-6">
          <p>강남 달토 | 달리는토끼 | 런닝레빗 하이퍼블릭</p>
          <p>주소: 서울 강남구 역삼동 604-11 삼정호텔 (언주역 8번 출구 도보 3분)</p>
          <p>영업시간: 365일 연중무휴 18:00 ~ 익일 15:00 (24시간 예약 상담)</p>
          <p>
            정찰제 기준: 기본 주대 160,000원 · R/T 50,000원 · T/C 120,000원 | 예약 문의:{' '}
            <a href="tel:01023033778" className="text-gray-200 hover:text-neon-cyan transition-colors">
              010-2303-3778
            </a>
          </p>
        </address>

        <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm mb-6">
          <a href="#intro" className="hover:text-neon-cyan transition-colors">소개</a>
          <a href="#system" className="hover:text-neon-cyan transition-colors">시스템</a>
          <a href="#pricing" className="hover:text-neon-cyan transition-colors">가격·주대</a>
          <a href="#guide" className="hover:text-neon-cyan transition-colors">영업시간</a>
          <a href="#faq" className="hover:text-neon-cyan transition-colors">자주 묻는 질문</a>
          <a href="#contact" className="hover:text-neon-cyan transition-colors">오시는 길</a>
        </div>

        <p className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} GANGNAM DALTO. All rights reserved. · 최종 정보 업데이트: 2026년 12월
        </p>
      </div>
    </footer>
  );
}
