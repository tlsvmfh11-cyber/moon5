import { motion } from 'framer-motion';
import { ChevronDown, Clock, Sparkles, HelpCircle, ArrowRight, Calculator, Users, MapPin, ShieldCheck, Layers, Briefcase, MessageSquareQuote } from 'lucide-react';
import { BRAND_SYNONYMS, FAQ_ITEMS } from '../../data/seoContent';
import { Link, type RoutePath } from '../../lib/router';

const comparisonRows = [
  {
    category: '강남 달토 (하이퍼블릭)',
    highlight: true,
    attendance: '일 평균 150~200명 (최상)',
    price: '기본 주대 16만 · T/C 12만 (합리적 정찰제)',
    choice: '다수 조 비교 초이스 가능',
    bestFor: '1인 방문 · 가성비 · 비즈니스 접대 · 모임',
  },
  {
    category: '텐프로 / 쩜오 (상위 업종)',
    highlight: false,
    attendance: '소수 정예 (30~60명대)',
    price: '기본 주대 30~50만+ · 높은 T/C',
    choice: '로테이션·제한적 초이스',
    bestFor: '고예산 VIP 단독 접대',
  },
  {
    category: '일반 퍼블릭 / 가라오케',
    highlight: false,
    attendance: '중소규모 (40~80명대)',
    price: '주대 유사하나 룸·출근 편차 큼',
    choice: '피크타임 초이스 대기 발생',
    bestFor: '단순 노래·술자리 위주',
  },
];

const timeGuides = [
  {
    badge: '1부 초반 · 18:00 ~ 20:30',
    title: '여유로운 룸 & 1:1 집중 케어',
    desc: '저녁 식사 직후 비즈니스 접대나 조용하게 1인 방문하시는 분들께 가장 적합한 시간대입니다. 룸 선택 폭이 넓고 첫 출근 조를 빠르게 확인하실 수 있습니다.',
  },
  {
    badge: '1부 피크 · 20:30 ~ 01:00',
    title: '일 평균 150~200명 최대 출근 타임',
    desc: '하루 중 출근 인원이 가장 많이 몰리는 황금 시간대입니다. 다양한 스타일의 조를 폭넓게 비교하며 초이스할 수 있으며, 사전 예약 시 대기 없이 바로 입실 가능합니다.',
  },
  {
    badge: '2부 심야·낮술 · 01:00 ~ 15:00',
    title: '2차 모임 & 합리적인 심야 운영',
    desc: '자정 이후 2차 술자리나 늦은 퇴근 후 방문, 낮술 모임까지 365일 연중무휴로 운영됩니다. 시간대별 2부 주대 혜택 여부는 출발 전 문의 시 정확히 안내해 드립니다.',
  },
];

const hubCards: { to: RoutePath; title: string; desc: string; badge: string; icon: typeof Calculator }[] = [
  {
    to: '/price',
    badge: 'PRICE & MENU',
    title: '가격·주대 계산기 & 양주 메뉴',
    desc: '인원·시간별 자동 견적 계산기, 12년·17년·21년산 양주 구성, 연장 비용 기준 총정리',
    icon: Calculator,
  },
  {
    to: '/system',
    badge: 'SYSTEM & ROOMS',
    title: '초이스 시스템 · 요일별 출근율 · 룸',
    desc: '월~일 요일별 출근 인원 표, 소형·중형·대형 VIP 룸 안내 및 초이스 실전 노하우',
    icon: Layers,
  },
  {
    to: '/solo',
    badge: 'SOLO GUIDE',
    title: '혼자(1인) 방문 완벽 가이드',
    desc: '1인 총액 33만원 내역, 혼자서도 눈치 안 보는 방문 팁, 추천 시간대 및 1인 후기',
    icon: Users,
  },
  {
    to: '/group',
    badge: 'GROUP & BUSINESS',
    title: '연말 모임 · 단체 회식 · 접대 가이드',
    desc: '4인~15인 대형 VIP 룸 사전 확보, 인원별 단체 견적표, 법인카드·영수증 정산 안내',
    icon: Briefcase,
  },
  {
    to: '/reviews',
    badge: 'REAL REVIEWS',
    title: '실제 방문 후기 · 이용 사례 모음',
    desc: '1인 혼자 방문, 거래처 접대, 연말 단체 모임, 2부 심야 방문까지 상황별 리얼 후기',
    icon: MessageSquareQuote,
  },
  {
    to: '/location',
    badge: 'LOCATION & HOURS',
    title: '삼정호텔 오시는 길 · 발렛 · 픽업',
    desc: '봉은사로 150(역삼동 604-11) 언주역 도보 3분 동선, 365일 영업시간표, 발렛·픽업',
    icon: MapPin,
  },
  {
    to: '/faq',
    badge: 'FAQ & CHECKLIST',
    title: '자주 묻는 질문 14선 & 체크리스트',
    desc: '바가지·과장 광고 피하는 4가지 필수 체크리스트와 방문 전 궁금증 14가지 완벽 답변',
    icon: ShieldCheck,
  },
];

export default function GuideFaq() {
  return (
    <section id="guide" aria-labelledby="guide-heading" className="py-28 md:py-32 bg-brand-black relative border-t border-white/5">
      <div className="container mx-auto px-6">
        {/* Part 0: 카테고리별 심층 가이드 바로가기 (내부 링크 허브) */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-accent-gold font-bold tracking-wider text-sm mb-3 block">
              주제별 심층 가이드
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              궁금한 정보만 골라 자세히 확인하세요
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              강남 달토(달리는토끼·런닝레빗)의 가격 계산, 요일별 출근율, 1인 혼자 방문, 오시는 길, FAQ를 전용 페이지로 자세히 정리했습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hubCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group bg-white/[0.04] border border-white/10 hover:border-accent-cyan/50 rounded-2xl p-7 transition-all hover:bg-white/[0.07] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold tracking-widest text-accent-cyan">
                        {card.badge}
                      </span>
                      <Icon className="w-5 h-5 text-accent-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-accent-cyan transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-5">{card.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors">
                    <span>상세 페이지 보기</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Part 0.5: 강남 달토 이름 유래 & 동일 매장 안내 (브랜드 동의어 정리) */}
        <div className="mb-24 bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-10">
          <div className="max-w-3xl mb-8">
            <span className="text-accent-cyan font-bold tracking-wider text-xs md:text-sm block mb-2">
              BRAND IDENTITY · 동일 매장 안내
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
              강남 달토 · 달리는토끼 · 런닝레빗 · 러닝래빗 · 달토가라오케, 모두 같은 곳입니다
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              2020년 서울 강남구 봉은사로 150(역삼동 604-11) 삼정호텔에 문을 연 이후 검색어에 따라 여러 명칭으로 불리고 있지만, 모두 동일한 강남 대표 하이퍼블릭 업장입니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND_SYNONYMS.map((item) => (
              <div key={item.name} className="bg-black/40 border border-white/10 rounded-2xl p-5">
                <h3 className="text-base font-bold text-white mb-2">{item.name}</h3>
                <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 1: 시간대별 방문 가이드 (영업시간 상세) */}
        <div className="mb-24">
          <div className="text-center mb-14">
            <span className="text-accent-cyan font-bold tracking-wider text-sm mb-3 block">
              영업시간 &amp; 타임별 가이드
            </span>
            <h2 id="guide-heading" className="text-3xl md:text-5xl font-bold text-white mb-4">
              방문 시간대별 추천 이용 안내
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              강남 달토는 365일 연중무휴 18:00~익일 15:00 운영됩니다. 원하시는 분위기에 맞춰 시간대를 선택해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {timeGuides.map((slot) => (
              <motion.article
                key={slot.badge}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-accent-cyan/40 transition-colors"
              >
                <div className="inline-flex items-center gap-2 text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-3 py-1.5 rounded-full mb-5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{slot.badge}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{slot.title}</h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">{slot.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part 2: 강남 하이퍼블릭 업종 비교표 */}
        <div className="mb-28">
          <div className="text-center mb-12">
            <span className="text-accent-purple font-bold tracking-wider text-sm mb-3 block">
              업종 구조 비교
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              강남 달토 하이퍼블릭 vs 타 업종 차이점
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              처음 방문하시는 분들이 가장 많이 헷갈리시는 텐프로·쩜오·일반 가라오케와의 구조적 차이를 객관적으로 정리했습니다.
            </p>
          </div>

          <div className="overflow-x-auto bg-white/[0.03] border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-xs md:text-sm">
                  <th className="py-4 px-5 font-semibold">구분</th>
                  <th className="py-4 px-5 font-semibold">평균 출근 규모</th>
                  <th className="py-4 px-5 font-semibold">가격 · 주대 구조</th>
                  <th className="py-4 px-5 font-semibold">초이스 특징</th>
                  <th className="py-4 px-5 font-semibold">추천 방문 유형</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm md:text-base">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.category}
                    className={row.highlight ? 'bg-accent-purple/15' : 'hover:bg-white/[0.02]'}
                  >
                    <td className="py-4 px-5 font-bold text-white">
                      <span className="inline-flex items-center gap-2">
                        {row.highlight && <Sparkles className="w-4 h-4 text-accent-gold flex-shrink-0" />}
                        {row.category}
                      </span>
                    </td>
                    <td className={`py-4 px-5 ${row.highlight ? 'text-accent-cyan font-semibold' : 'text-gray-300'}`}>
                      {row.attendance}
                    </td>
                    <td className={`py-4 px-5 ${row.highlight ? 'text-accent-gold font-semibold' : 'text-gray-300'}`}>
                      {row.price}
                    </td>
                    <td className="py-4 px-5 text-gray-300">{row.choice}</td>
                    <td className="py-4 px-5 text-gray-300">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Part 3: FAQ 자주 묻는 질문 — native <details> keeps 100% of answers in DOM for Googlebot indexing */}
        <div id="faq" className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-accent-gold font-bold tracking-wider text-sm mb-3 inline-flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              FAQ 자주 묻는 질문
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              방문 전 가장 많이 물어보시는 질문
            </h2>
            <p className="text-gray-400">
              강남 달토(달리는토끼·런닝레빗) 가격, 영업시간, 1인 방문, 주차·픽업에 대한 핵심 답변입니다.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.slice(0, 8).map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-colors hover:border-white/20"
              >
                <summary className="list-none cursor-pointer w-full px-6 py-5 text-left flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <span className="text-base md:text-lg font-bold text-white">
                    <span className="text-accent-cyan mr-2">Q.</span>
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

          <div className="mt-10 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-accent-gold/50 text-accent-gold hover:bg-accent-gold hover:text-black font-bold transition-colors"
            >
              <span>FAQ 14선 전체 &amp; 바가지 피하는 체크리스트 보기</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
