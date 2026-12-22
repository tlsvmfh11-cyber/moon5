import { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Phone,
  MessageCircle,
  Send,
  Calculator,
  Check,
  Clock,
  MapPin,
  Train,
  Car,
  ShieldCheck,
  Users,
  Sparkles,
  Copy,
  ArrowRight,
} from 'lucide-react';
import { Link, type RoutePath } from '../lib/router';
import {
  ADDRESS_DUAL,
  ADDRESS_FULL,
  ADDRESS_ROAD,
  CHECKLIST_ITEMS,
  DETAILED_REVIEWS,
  FAQ_ITEMS,
  GROUP_ESTIMATES,
  LIQUOR_MENU,
  PERSON_ESTIMATES,
  PHONE_DISPLAY,
  PHONE_TEL,
  ROOM_TYPES,
  TELEGRAM_URL,
  WEEKLY_ATTENDANCE,
  type ReviewItem,
} from '../data/seoContent';

function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
}: {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="pt-32 pb-16 bg-gradient-to-b from-brand-dark via-brand-black to-brand-black border-b border-white/10">
      <div className="container mx-auto px-6 max-w-5xl">
        <nav aria-label="브레드크럼" className="flex items-center gap-2 text-xs md:text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-accent-cyan transition-colors">
            강남 달토 홈
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-600" />
          <span className="text-white font-medium">{breadcrumb}</span>
        </nav>
        <p className="text-accent-cyan font-bold tracking-[0.2em] text-xs md:text-sm uppercase mb-4">
          {eyebrow}
        </p>
        <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-5">
          {title}
        </h1>
        <p className="text-gray-300 text-base md:text-xl leading-relaxed max-w-3xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

function SubpageCta({ currentPath }: { currentPath: RoutePath }) {
  const allLinks: { to: RoutePath; label: string; sub: string }[] = [
    { to: '/price', label: '가격·주대 계산기', sub: '1인~4인 총액 · 양주 메뉴' },
    { to: '/system', label: '시스템·초이스·룸', sub: '요일별 출근율 · 룸 안내' },
    { to: '/solo', label: '혼자(1인) 방문 가이드', sub: '1인 총액 33만원 · 실전 팁' },
    { to: '/group', label: '단체·연말 모임·접대', sub: '대형룸 · 법인카드 · 단체 견적' },
    { to: '/reviews', label: '실제 방문 후기 모음', sub: '혼자·회식·접대 리얼 리뷰' },
    { to: '/location', label: '위치·오시는 길·영업시간', sub: '봉은사로 150 삼정호텔 · 발렛' },
    { to: '/faq', label: 'FAQ 14선 & 체크리스트', sub: '방문 전 필수 확인 사항' },
  ];
  const relatedLinks = allLinks.filter((item) => item.to !== currentPath);

  return (
    <section className="py-20 bg-brand-dark border-t border-white/10">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 md:p-10 text-center mb-12">
          <p className="text-accent-cyan text-xs font-bold tracking-widest uppercase mb-3">
            365일 연중무휴 18:00 ~ 익일 15:00 · 24시간 실시간 상담
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            출발 전 실시간 룸·출근 현황을 바로 확인하세요
          </h2>
          <p className="text-gray-400 text-sm md:text-base mb-8">
            인원·방문 시간만 알려주시면 대기 없는 룸 확보와 정확한 정찰 견적을 즉시 안내해 드립니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>전화 문의 ({PHONE_DISPLAY})</span>
            </a>
            <a
              href={`sms:${PHONE_TEL}`}
              className="px-8 py-4 border border-white/20 bg-white/5 text-white font-bold rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>문자 문의</span>
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#0088cc] text-white font-bold rounded-full hover:bg-[#006699] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span>텔레그램</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
            다른 강남 달토 상세 가이드 보기
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group bg-white/[0.03] border border-white/10 hover:border-accent-cyan/40 rounded-xl p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-white font-bold mb-1 group-hover:text-accent-cyan transition-colors">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-400 mb-3">{item.sub}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-accent-gold font-semibold">
                  바로가기 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===========================
 * 1. /price — 가격 · 주대 · 계산기
 * =========================== */
export function PricePage() {
  const [guests, setGuests] = useState(2);
  const [hours, setHours] = useState(1);
  const [bottles, setBottles] = useState(1);

  const liquorCost = bottles * 160000;
  const rtCost = 50000;
  const tcCost = guests * hours * 120000;
  const totalCost = liquorCost + rtCost + tcCost;
  const perPersonCost = Math.round(totalCost / guests);

  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="가격 · 주대 안내"
        eyebrow="TRANSPARENT PRICING · 2026 정찰제"
        title="강남 달토 가격·주대 총정리 및 실시간 견적 계산기"
        subtitle="강남 달토(달리는토끼·런닝레빗)는 기본 주대 160,000원, R/T 50,000원, T/C 120,000원 정찰제로 운영됩니다. 방문 전 인원·시간별 예상 총액과 양주 구성을 투명하게 확인하세요."
      />

      <div className="container mx-auto px-6 max-w-5xl py-16 space-y-16">
        {/* 인터랙티브 정찰제 견적 계산기 */}
        <section aria-labelledby="calc-heading" className="bg-white/[0.04] border border-accent-gold/30 rounded-3xl p-6 md:p-10">
          <div className="flex items-center gap-2.5 text-accent-gold font-bold mb-2">
            <Calculator className="w-5 h-5" />
            <span className="text-sm uppercase tracking-wider">실시간 예상 견적 계산기</span>
          </div>
          <h2 id="calc-heading" className="text-2xl md:text-3xl font-bold text-white mb-6">
            인원 · 이용 시간 · 양주 병 수로 예상 총액 계산하기
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-gray-400 mb-3">방문 인원</p>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setGuests(n)}
                    className={`py-2.5 rounded-xl font-bold text-sm transition-colors ${
                      guests === n ? 'bg-accent-cyan text-black' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {n}인
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-gray-400 mb-3">이용 시간 (T/C 기준)</p>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHours(h)}
                    className={`py-2.5 rounded-xl font-bold text-sm transition-colors ${
                      hours === h ? 'bg-accent-gold text-black' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {h}시간
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
              <p className="text-sm text-gray-400 mb-3">12년산 양주 (병)</p>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBottles(b)}
                    className={`py-2.5 rounded-xl font-bold text-sm transition-colors ${
                      bottles === b ? 'bg-accent-purple text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {b}병
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-black/60 border border-white/10 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-gray-300">
                <span>기본 주대 (160,000원 × {bottles}병)</span>
                <span className="font-semibold text-white">{liquorCost.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>R/T 룸비 (1회 고정)</span>
                <span className="font-semibold text-white">{rtCost.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>T/C (120,000원 × {guests}명 × {hours}시간)</span>
                <span className="font-semibold text-white">{tcCost.toLocaleString()}원</span>
              </div>
            </div>
            <div className="md:border-l md:border-white/10 md:pl-6 text-left md:text-right">
              <p className="text-xs text-gray-400 mb-1">정찰제 기준 예상 합계</p>
              <p className="text-3xl md:text-4xl font-black text-accent-gold mb-1">
                {totalCost.toLocaleString()}원
              </p>
              <p className="text-sm text-accent-cyan font-semibold">
                1인당 약 {perPersonCost.toLocaleString()}원
              </p>
            </div>
          </div>
        </section>

        {/* 인원별 표준 총액표 */}
        <section aria-labelledby="table-heading">
          <h2 id="table-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
            인원별 1시간 기본 예상 총액표
          </h2>
          <p className="text-gray-400 mb-6">
            기본 양주 1병(과일안주·맥주·음료 포함)과 1시간 T/C 기준의 정찰제 예시입니다.
          </p>
          <div className="overflow-x-auto bg-white/[0.03] border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-xs md:text-sm">
                  <th className="py-4 px-5">방문 인원</th>
                  <th className="py-4 px-5">기본 주대</th>
                  <th className="py-4 px-5">R/T (룸비)</th>
                  <th className="py-4 px-5">T/C (1시간)</th>
                  <th className="py-4 px-5 text-accent-gold">예상 총액</th>
                  <th className="py-4 px-5 text-accent-cyan">1인당 예상</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm md:text-base">
                {PERSON_ESTIMATES.map((row) => (
                  <tr key={row.people}>
                    <td className="py-4 px-5 font-bold text-white">{row.people}</td>
                    <td className="py-4 px-5 text-gray-300">{row.liquor}</td>
                    <td className="py-4 px-5 text-gray-300">{row.rt}</td>
                    <td className="py-4 px-5 text-gray-300">{row.tc}</td>
                    <td className="py-4 px-5 font-bold text-accent-gold">{row.total}</td>
                    <td className="py-4 px-5 font-semibold text-accent-cyan">{row.perPerson}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 양주 메뉴 및 기본 세팅 안내 */}
        <section aria-labelledby="liquor-heading">
          <h2 id="liquor-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
            양주 라인업 및 기본 세트 포함 내역
          </h2>
          <p className="text-gray-400 mb-6">
            정품 위스키만 취급하며, 기본 160,000원 세트 주문 시 안주와 음료가 별도 비용 없이 함께 제공됩니다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LIQUOR_MENU.map((item) => (
              <div key={item.grade} className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-accent-gold bg-accent-gold/10 px-3 py-1 rounded-full">
                    {item.note}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-4 mb-2">{item.grade}</h3>
                  <p className="text-sm text-gray-300 mb-3 leading-relaxed">{item.bottles}</p>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">{item.includes}</p>
                </div>
                <div className="pt-4 border-t border-white/10 text-xl font-black text-accent-cyan">
                  {item.price}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 결제 및 정산 원칙 */}
        <section className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-5">
            결제 수단 및 투명 정산 4대 원칙
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300 text-sm md:text-base">
            {[
              '현금·신용카드·법인카드·계좌이체 모두 정찰 기준 정산',
              '연장 및 추가 주류는 고객의 사전 동의 없이 절대 청구하지 않음',
              '2부(새벽 01:00~15:00) 및 평일 단체 예약 혜택은 문의 시 즉시 안내',
              '입실 직후 담당자가 총액 구조를 다시 한 번 브리핑 후 시작',
            ].map((text) => (
              <li key={text} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <SubpageCta currentPath="/price" />
    </article>
  );
}

/* ===========================
 * 2. /system — 시스템 · 출근율 · 룸
 * =========================== */
export function SystemPage() {
  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="시스템 · 초이스 · 룸"
        eyebrow="HYPERPUBLIC SYSTEM & ATTENDANCE"
        title="강남 달토 초이스 시스템·요일별 출근율·룸 안내"
        subtitle="하이퍼블릭의 만족도는 '출근 인원·룸 컨디션·담당의 초이스 매칭' 세 가지에서 결정됩니다. 요일별 평균 출근율과 룸 규모, 초이스 실전 노하우를 정리했습니다."
      />

      <div className="container mx-auto px-6 max-w-5xl py-16 space-y-16">
        {/* 요일별 평균 출근율 및 대기 현황 */}
        <section aria-labelledby="weekly-heading">
          <h2 id="weekly-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
            요일별 평균 출근 인원 및 룸 대기 현황
          </h2>
          <p className="text-gray-400 mb-6">
            강남 달토는 대형 하이퍼블릭 특성상 평일 초반부터 일요일까지 연중무휴 높은 출근율을 유지합니다.
          </p>
          <div className="overflow-x-auto bg-white/[0.03] border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-xs md:text-sm">
                  <th className="py-4 px-5">요일 구분</th>
                  <th className="py-4 px-5">일 평균 출근율</th>
                  <th className="py-4 px-5">대기 및 예약 팁</th>
                  <th className="py-4 px-5">추천 방문 목적</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm md:text-base">
                {WEEKLY_ATTENDANCE.map((row) => (
                  <tr key={row.day}>
                    <td className="py-4 px-5 font-bold text-white">{row.day}</td>
                    <td className="py-4 px-5 font-bold text-accent-cyan">{row.attendance}</td>
                    <td className="py-4 px-5 text-accent-gold">{row.waitTime}</td>
                    <td className="py-4 px-5 text-gray-300">{row.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 룸 타입 3종 상세 안내 */}
        <section aria-labelledby="rooms-heading">
          <h2 id="rooms-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
            인원별 프라이빗 룸 시설 안내
          </h2>
          <p className="text-gray-400 mb-8">
            역삼동 삼정호텔 내 다수의 대형·중형·소형 프라이빗 룸을 완비해 피크 시간대에도 쾌적하게 이용하실 수 있습니다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROOM_TYPES.map((room) => (
              <div key={room.type} className="bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={room.image}
                    alt={`강남 달토 ${room.type}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-accent-purple bg-accent-purple/15 px-3 py-1 rounded-full">
                    {room.capacity}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-3 mb-2">{room.type}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{room.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 초이스 실전 노하우 */}
        <section className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-2 text-accent-cyan font-bold mb-3">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm">현장 담당자가 알려주는 실전 팁</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            강남 달토 초이스 만족도를 높이는 3가지 방법
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
              <p className="text-accent-gold font-black text-2xl mb-2">01</p>
              <h3 className="text-white font-bold mb-2">원하는 스타일을 솔직하게 말하기</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                청순·화려·대화 잘 통하는 스타일 등 취향을 미리 말씀해 주시면 담당이 맞지 않는 조를 걸러내고 핵심 조만 빠르게 보여드립니다.
              </p>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
              <p className="text-accent-gold font-black text-2xl mb-2">02</p>
              <h3 className="text-white font-bold mb-2">조급하게 첫 조에서 결정하지 않기</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                출근 인원이 150~200명 수준으로 많기 때문에 2~3개 조를 여유 있게 비교한 뒤 마음에 드는 분을 선택하셔도 전혀 부담이 없습니다.
              </p>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
              <p className="text-accent-gold font-black text-2xl mb-2">03</p>
              <h3 className="text-white font-bold mb-2">접대 vs 편한 자리 분위기 구분</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                조용한 비즈니스 대화 자리인지, 신나게 노래하며 노는 모임인지에 따라 룸 위치와 매칭 성향을 다르게 세팅해 드립니다.
              </p>
            </div>
          </div>
        </section>
      </div>

      <SubpageCta currentPath="/system" />
    </article>
  );
}

/* ===========================
 * 3. /solo — 혼자(1인) 방문 완벽 가이드
 * =========================== */
export function SoloPage() {
  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="혼자(1인) 방문 가이드"
        eyebrow="SOLO VISIT PERFECT GUIDE"
        title="강남 달토 혼자(1인) 방문 완벽 가이드 — 1인 총액 33만원"
        subtitle="강남 하이퍼블릭을 혼자 방문해도 어색하지 않을지 고민되시나요? 강남 달토는 1인 방문 비중이 매우 높으며, 담당의 1:1 전담 케어로 처음 오시는 분도 편안하게 이용하실 수 있습니다."
      />

      <div className="container mx-auto px-6 max-w-5xl py-16 space-y-16">
        {/* 1인 정찰제 영수증 요약 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/[0.04] border border-accent-cyan/30 rounded-3xl p-8 md:p-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded-full mb-4">
              <Users className="w-3.5 h-3.5" />
              1인 혼자 방문 투명 정산
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              혼자 오실 때 딱 330,000원 (1시간 기본)
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5">
              1인이라고 해서 룸비나 주대를 더 받지 않습니다. 12년산 양주 1병, 과일안주, 맥주·음료 기본 세팅, 프라이빗 소형 룸, 1시간 T/C가 모두 포함된 정찰제 합계입니다.
            </p>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> 1인 전용 아늑한 소형 프라이빗 룸 배정</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> 입실 전 담당자가 1:1로 시스템·비용 먼저 안내</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent-gold" /> 1시간만 깔끔하게 이용 후 귀가해도 전혀 눈치 없음</li>
            </ul>
          </div>
          <div className="bg-black/60 border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex justify-between border-b border-white/10 pb-3 text-gray-300">
              <span>기본 주대 (12년산 양주+안주+음료)</span>
              <span className="font-bold text-white">160,000원</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-3 text-gray-300">
              <span>R/T (프라이빗 룸비)</span>
              <span className="font-bold text-white">50,000원</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-3 text-gray-300">
              <span>T/C (1명 · 1시간 기준)</span>
              <span className="font-bold text-white">120,000원</span>
            </div>
            <div className="flex justify-between items-end pt-1">
              <span className="text-white font-bold text-lg">1인 기본 예상 총액</span>
              <span className="text-3xl font-black text-accent-gold">330,000원</span>
            </div>
          </div>
        </section>

        {/* 혼자 방문 실전 팁 4가지 */}
        <section aria-labelledby="solo-tips-heading">
          <h2 id="solo-tips-heading" className="text-2xl md:text-3xl font-bold text-white mb-6">
            혼자(1인) 방문 시 가장 만족도 높은 실전 노하우
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: '추천 시간대: 평일 18:30 ~ 21:00 또는 2부 01:30 이후',
                desc: '너무 북적이는 금·토 한밤중보다 1부 초반이나 평일에 방문하시면 룸 여유가 충분해 훨씬 차분하고 집중된 케어를 받으실 수 있습니다.',
              },
              {
                title: '출발 전 "혼자 방문"이라고 미리 말씀해 주세요',
                desc: '미리 1인 방문을 알려주시면 대기실이나 복도에서 어색하게 기다리지 않도록 도착 즉시 1인 전용 프라이빗 룸으로 바로 안내해 드립니다.',
              },
              {
                title: '대화가 편한 성향인지, 즐거운 분위기인지 알려주세요',
                desc: '혼자 오시는 분들은 조용히 술 한잔하며 대화 나누길 원하시는 경우가 많습니다. 성향에 맞춰 말 잘 통하고 매너 좋은 조 위주로 초이스를 구성합니다.',
              },
              {
                title: '남은 양주 처리 & 깔끔한 1시간 마무리',
                desc: '1시간 이용 후 연장은 전적으로 선택 사항입니다. 짧게 스트레스 풀고 귀가하실 때에도 부담 없이 정찰 금액 그대로 정산하고 마무리하실 수 있습니다.',
              },
            ].map((tip) => (
              <div key={tip.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-7">
                <h3 className="text-lg font-bold text-white mb-2.5">{tip.title}</h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 1인 방문 실제 후기 */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">실제 혼자(1인) 방문 고객 후기</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <blockquote className="bg-[#111] border border-white/10 rounded-2xl p-7">
              <p className="text-gray-300 leading-relaxed mb-4">
                "지방 출장 와서 혼자 처음 가봤는데 문의할 때부터 1인 총액 33만원이라고 딱 정리해줘서 믿음이 갔습니다. 도착하자마자 바로 룸 들어가서 편하게 초이스했고 전혀 어색하지 않았어요."
              </p>
              <footer className="text-xs text-accent-cyan font-semibold">평일 19:30 · 1인 첫 방문 고객</footer>
            </blockquote>
            <blockquote className="bg-[#111] border border-white/10 rounded-2xl p-7">
              <p className="text-gray-300 leading-relaxed mb-4">
                "혼자라 눈치 보일까 걱정했는데 담당분이 처음부터 끝까지 챙겨주고, 1시간 딱 채우고 연장 강요 없이 깔끔하게 계산해줘서 다음에도 혼자 편하게 올 생각입니다."
              </p>
              <footer className="text-xs text-accent-cyan font-semibold">수요일 20:30 · 1인 재방문 고객</footer>
            </blockquote>
          </div>
        </section>
      </div>

      <SubpageCta currentPath="/solo" />
    </article>
  );
}

/* ===========================
 * 4. /location — 위치 · 오시는 길 · 영업시간
 * =========================== */
export function LocationPage() {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ADDRESS_ROAD).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="위치 · 오시는 길"
        eyebrow="LOCATION · OPERATING HOURS · VALET & PICKUP"
        title="강남 달토 위치·삼정호텔 오시는 길·영업시간 안내"
        subtitle="서울 강남구 봉은사로 150 (지번: 역삼동 604-11) 삼정호텔에 위치해 있으며 9호선 언주역에서 도보 3분 거리입니다. 365일 연중무휴 영업시간과 발렛·강남권 픽업 안내를 확인하세요."
      />

      <div className="container mx-auto px-6 max-w-5xl py-16 space-y-12">
        {/* 핵심 주소 + 영업시간 2열 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white/[0.04] border border-white/10 rounded-3xl p-8">
            <div className="flex items-center gap-2 text-accent-cyan font-bold mb-4">
              <MapPin className="w-5 h-5" />
              <h2>정확한 주소 (도로명 · 지번)</h2>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white mb-2">{ADDRESS_DUAL}</p>
            <p className="text-xs text-gray-400 mb-2">
              도로명: {ADDRESS_ROAD} / 지번: {ADDRESS_FULL}
            </p>
            <p className="text-sm text-gray-400 mb-6">
              카카오내비 · 티맵 · 네이버지도에서 "삼정호텔" 또는 "봉은사로 150" / "역삼동 604-11"을 검색하시면 정문으로 바로 안내됩니다.
            </p>
            <button
              type="button"
              onClick={copyAddress}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cyan text-black font-bold text-sm hover:opacity-90 transition-opacity"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '도로명 주소가 복사되었습니다' : '주소 복사하기 (봉은사로 150)'}</span>
            </button>
          </section>

          <section className="bg-white/[0.04] border border-white/10 rounded-3xl p-8">
            <div className="flex items-center gap-2 text-accent-gold font-bold mb-4">
              <Clock className="w-5 h-5" />
              <h2>영업시간 (365일 연중무휴)</h2>
            </div>
            <dl className="space-y-3 text-sm md:text-base">
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <dt className="text-gray-400">1부 정규 영업</dt>
                <dd className="text-white font-bold">오후 18:00 ~ 익일 01:00</dd>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <dt className="text-gray-400">2부 심야 · 낮술</dt>
                <dd className="text-white font-bold">새벽 01:00 ~ 오후 15:00</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-400">예약 · 출근 문의</dt>
                <dd className="text-accent-cyan font-bold">24시간 실시간 응대</dd>
              </div>
            </dl>
          </section>
        </div>

        {/* 교통편 상세 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
            <div className="flex items-center gap-2 text-accent-purple font-bold mb-4">
              <Train className="w-5 h-5" />
              <h3>지하철 도보 오시는 길</h3>
            </div>
            <ul className="space-y-4 text-sm md:text-base text-gray-300">
              <li>
                <strong className="text-white block mb-1">9호선 언주역 (가장 가까움 · 도보 3분)</strong>
                언주역 8번 출구로 나와 신논현역 방향 직진 약 200m, 삼정호텔 도착
              </li>
              <li>
                <strong className="text-white block mb-1">9호선·신분당선 신논현역 (도보 7분)</strong>
                신논현역 4번 출구로 나와 봉은사로 언주역 방향 직진 약 500m
              </li>
              <li>
                <strong className="text-white block mb-1">2호선 역삼역 · 강남역 (택시 기본요금 5분)</strong>
                강남역·역삼역·선릉역 어디서든 차량 5~7분 거리로 접근성이 뛰어납니다.
              </li>
            </ul>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
            <div className="flex items-center gap-2 text-accent-cyan font-bold mb-4">
              <Car className="w-5 h-5" />
              <h3>발렛파킹 &amp; 강남권 픽업 서비스</h3>
            </div>
            <ul className="space-y-4 text-sm md:text-base text-gray-300">
              <li>
                <strong className="text-white block mb-1">삼정호텔 발렛파킹 지원</strong>
                자차로 오실 경우 삼정호텔 정문 발렛 부스에 차량을 맡기신 뒤 담당에게 연락 주시면 즉시 안내해 드립니다.
              </li>
              <li>
                <strong className="text-white block mb-1">강남권 예약 고객 픽업 안내</strong>
                강남역·신논현역·역삼역·선릉역·삼성역·논현동·청담동 등 강남권 인근에서 이동이 번거로우실 경우 사전 문의 시 픽업 차량을 지원합니다.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <SubpageCta currentPath="/location" />
    </article>
  );
}

/* ===========================
 * 5. /group — 연말 모임 · 단체 회식 · 비즈니스 접대 가이드
 * =========================== */
export function GroupPage() {
  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="단체 회식 · 접대 · 연말 모임"
        eyebrow="GROUP RESERVATION · YEAR-END · BUSINESS VIP"
        title="강남 달토 연말 모임·단체 회식·비즈니스 접대 완벽 가이드"
        subtitle="4인 비즈니스 접대부터 8인~15인 연말 송년회·기업 단체 회식까지 대형 VIP 룸 사전 확보, 인원별 투명 정찰 견적, 법인카드 및 영수증 정산 방법을 한 번에 정리했습니다."
      />

      <div className="container mx-auto px-6 max-w-5xl py-16 space-y-16">
        {/* 단체 인원별 정찰 견적표 */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            단체 인원별 예상 견적표 (4인 ~ 10인+ 기준)
          </h2>
          <p className="text-gray-400 mb-6 text-sm md:text-base">
            인원이 많아질수록 룸비(R/T 5만원)와 주대가 나뉘어 1인당 부담 금액은 16~18만원대로 내려갑니다.
          </p>
          <div className="overflow-x-auto bg-white/[0.03] border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-white/10 text-xs md:text-sm text-gray-400">
                  <th className="py-4 px-5">모임 규모</th>
                  <th className="py-4 px-5">배정 룸</th>
                  <th className="py-4 px-5">권장 주대</th>
                  <th className="py-4 px-5">R/T + T/C</th>
                  <th className="py-4 px-5">예상 총액</th>
                  <th className="py-4 px-5">1인당 평균</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm md:text-base">
                {GROUP_ESTIMATES.map((row) => (
                  <tr key={row.people} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-5 font-bold text-white">{row.people}</td>
                    <td className="py-4 px-5 text-accent-cyan font-medium">{row.room}</td>
                    <td className="py-4 px-5 text-gray-300">{row.bottles}</td>
                    <td className="py-4 px-5 text-gray-300">{row.rt} + {row.tc}</td>
                    <td className="py-4 px-5 font-bold text-accent-gold">{row.total}</td>
                    <td className="py-4 px-5 text-gray-200">{row.perPerson}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 목적별 세팅 팁 */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            연말 송년회 · 비즈니스 접대 실패 없는 예약 체크포인트
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: '1. 연말·목·금·토 대형 룸은 최소 2~3시간 전 사전 확보',
                desc: '6인 이상 대형 VIP 룸은 피크타임(20:30~24:00)에 가장 먼저 소진됩니다. 저녁 식사 시작 전 인원·예정 시간만 알려주시면 대기 없이 대형 룸을 미리 잡아드립니다.',
              },
              {
                title: '2. 거래처 비즈니스 접대는 1부 초반(18:30~20:30) 추천',
                desc: '조용하고 쾌적한 동선으로 입장 가능하며, 첫 출근 조 컨디션이 최상일 때 여유롭게 초이스를 진행하실 수 있어 임원·거래처 만족도가 가장 높습니다.',
              },
              {
                title: '3. 법인카드 결제 · 영수증 처리 및 17년·21년산 주류 세팅',
                desc: '법인카드 결제와 영수증 정산이 깔끔하게 지원되며, 접대 격에 맞춰 골든블루 다이아몬드·발렌타인 17년/21년·로얄살루트 등 프리미엄 주류도 정찰 기준으로 준비해 드립니다.',
              },
              {
                title: '4. 삼정호텔 발렛파킹 & 강남권 단체 이동 지원',
                desc: '서울 강남구 봉은사로 150 삼정호텔 정문 발렛파킹이 가능해 의전 차량·자차 방문이 편리하며, 9호선 언주역 도보 3분 거리라 회식 2차로 단체 이동하기 최적입니다.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-7">
                <h3 className="text-lg font-bold text-white mb-2.5">{item.title}</h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <SubpageCta currentPath="/group" />
    </article>
  );
}

/* ===========================
 * 6. /reviews — 실제 방문 후기 모음
 * =========================== */
export function ReviewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | ReviewItem['category']>('전체');
  const categories: ('전체' | ReviewItem['category'])[] = [
    '전체',
    '혼자 방문',
    '비즈니스 접대',
    '단체·연말 모임',
    '첫 방문',
    '2부 심야',
  ];

  const filtered =
    selectedCategory === '전체'
      ? DETAILED_REVIEWS
      : DETAILED_REVIEWS.filter((r) => r.category === selectedCategory);

  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="실제 방문 후기"
        eyebrow="VERIFIED CUSTOMER EXPERIENCES"
        title="강남 달토 실제 방문 후기 및 상황별 이용 사례"
        subtitle="혼자(1인) 방문, 거래처 비즈니스 접대, 연말 단체 모임, 첫 방문, 2부 심야 이용까지 실제 고객들이 경험한 강남 달토(달리는토끼·런닝레빗·러닝래빗)의 정찰제 만족도와 현장 후기입니다."
      />

      <div className="container mx-auto px-6 max-w-5xl py-16 space-y-12">
        {/* 카테고리 필터 */}
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold border transition-colors ${
                selectedCategory === cat
                  ? 'bg-accent-cyan text-black border-accent-cyan'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 후기 카드 리스트 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((review) => (
            <article
              key={review.title}
              className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 flex flex-col justify-between hover:border-accent-cyan/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded-full">
                    {review.category}
                  </span>
                  <span className="text-xs text-gray-500">{review.tag}</span>
                </div>
                <h2 className="text-lg md:text-xl font-bold text-white mb-3 leading-snug">
                  {review.title}
                </h2>
                <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-5">
                  "{review.text}"
                </p>
              </div>
              <p className="text-xs text-gray-400 border-t border-white/10 pt-3 font-medium">
                {review.meta}
              </p>
            </article>
          ))}
        </div>
      </div>

      <SubpageCta currentPath="/reviews" />
    </article>
  );
}

/* ===========================
 * 7. /faq — FAQ 14선 & 체크리스트
 * =========================== */
export function FaqPage() {
  return (
    <article className="bg-brand-black min-h-screen">
      <PageHeader
        breadcrumb="자주 묻는 질문 (FAQ)"
        eyebrow="FAQ 14 & ANTI-OVERCHARGE CHECKLIST"
        title="강남 달토 자주 묻는 질문 14선 & 바가지 피하는 체크리스트"
        subtitle="강남 달토(달리는토끼·런닝레빗·러닝래빗·달토가라오케) 이름 유래부터 주대, 영업시간, 1인 방문, 연말 단체 예약, 법인카드, 주차·픽업까지 가장 많이 나오는 질문 14가지를 정리했습니다."
      />

      <div className="container mx-auto px-6 max-w-4xl py-16 space-y-16">
        {/* 바가지·과장 광고 피하는 4대 체크리스트 */}
        <section aria-labelledby="checklist-heading">
          <div className="flex items-center gap-2 text-accent-gold font-bold mb-3">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm">방문 전 필수 확인</span>
          </div>
          <h2 id="checklist-heading" className="text-2xl md:text-3xl font-bold text-white mb-6">
            강남 하이퍼블릭 처음 가실 때 꼭 체크할 4가지
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHECKLIST_ITEMS.map((item) => (
              <div key={item.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <h3 className="text-base md:text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 전체 14개 FAQ (<details>로 100% DOM 노출) */}
        <section aria-labelledby="faq-all-heading">
          <h2 id="faq-all-heading" className="text-2xl md:text-3xl font-bold text-white mb-6">
            자주 묻는 질문 (FAQ) 전체 14선
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.q}
                open={idx < 3}
                className="group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-colors"
              >
                <summary className="list-none cursor-pointer px-6 py-5 flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <span className="text-base md:text-lg font-bold text-white">
                    <span className="text-accent-cyan mr-2">Q{idx + 1}.</span>
                    {item.q}
                  </span>
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 group-open:rotate-180 group-open:text-accent-cyan" />
                </summary>
                <div className="px-6 pb-6 pt-3 text-gray-300 text-sm md:text-base leading-relaxed border-t border-white/5">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>

      <SubpageCta currentPath="/faq" />
    </article>
  );
}
