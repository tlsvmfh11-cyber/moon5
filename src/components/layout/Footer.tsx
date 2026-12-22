import { Link } from '../../lib/router';

export default function Footer() {
  return (
    <footer className="bg-holo-dark border-t border-white/10 py-14 pb-28 md:pb-14">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <Link to="/" className="inline-block text-2xl font-bold mb-4 text-gray-200 tracking-tight hover:text-neon-cyan transition-colors">
          GANGNAM DALTO
        </Link>

        <address className="not-italic text-gray-400 text-sm space-y-1.5 mb-8">
          <p>강남 달토 | 달리는토끼 | 런닝레빗 | 러닝래빗 | 달토가라오케 하이퍼블릭</p>
          <p>주소: 서울 강남구 봉은사로 150 (역삼동 604-11) 삼정호텔 · 9호선 언주역 8번 출구 도보 3분</p>
          <p>영업시간: 365일 연중무휴 18:00 ~ 익일 15:00 (24시간 예약 상담)</p>
          <p>
            정찰제 기준: 기본 주대 160,000원 · R/T 50,000원 · T/C 120,000원 | 예약 문의:{' '}
            <a href="tel:01023033778" className="text-gray-200 hover:text-neon-cyan transition-colors font-semibold">
              010-2303-3778
            </a>
          </p>
        </address>

        <nav aria-label="사이트맵 메뉴" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-gray-300 text-sm mb-8">
          <Link to="/" className="hover:text-neon-cyan transition-colors">강남 달토 홈</Link>
          <Link to="/price" className="hover:text-neon-cyan transition-colors">가격·주대 계산기</Link>
          <Link to="/system" className="hover:text-neon-cyan transition-colors">시스템·초이스·룸</Link>
          <Link to="/solo" className="hover:text-neon-cyan transition-colors">혼자(1인) 방문</Link>
          <Link to="/group" className="hover:text-neon-cyan transition-colors">단체·연말 모임</Link>
          <Link to="/reviews" className="hover:text-neon-cyan transition-colors">실제 방문 후기</Link>
          <Link to="/location" className="hover:text-neon-cyan transition-colors">삼정호텔 오시는 길</Link>
          <Link to="/faq" className="hover:text-neon-cyan transition-colors">자주 묻는 질문(FAQ)</Link>
        </nav>

        <p className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} GANGNAM DALTO. All rights reserved. · 최종 정보 업데이트: 2026년 12월 23일
        </p>
      </div>
    </footer>
  );
}
