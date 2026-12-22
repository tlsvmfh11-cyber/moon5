import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Clock, Sparkles, HelpCircle } from 'lucide-react';

export const faqItems = [
  {
    q: '강남 달토, 달리는토끼, 런닝레빗은 모두 같은 곳인가요?',
    a: '네, 모두 동일한 강남 역삼동 삼정호텔 하이퍼블릭을 지칭하는 이름입니다. 과거 달리는토끼·런닝레빗으로 불리던 업장이 현재 "강남 달토"로 불리고 있으며, 높은 출근율과 정찰제 시스템은 그대로 유지되고 있습니다.',
  },
  {
    q: '강남 달토 영업시간과 휴무일은 어떻게 되나요?',
    a: '365일 연중무휴로 운영되며, 매일 오후 18:00부터 익일 오후 15:00까지 영업합니다. 1부 정규 타임은 18:00~01:00, 2부 심야·낮술 타임은 01:00~15:00로 나뉘며, 예약 및 출근 현황 문의는 24시간 가능합니다.',
  },
  {
    q: '혼자(1인) 방문해도 괜찮나요? 1인 총 비용은 얼마인가요?',
    a: '네, 강남 달토는 1인 방문 고객 비중이 매우 높은 편입니다. 1인 기준 1시간 기본 이용 시 기본 주대 160,000원 + R/T 50,000원 + T/C 120,000원으로 총 330,000원이며, 담당이 입실부터 초이스·마무리까지 직접 케어해 드립니다.',
  },
  {
    q: '기본 주대 160,000원 외에 추가로 붙는 숨은 비용이 있나요?',
    a: '없습니다. 기본 주대 160,000원에는 12년산 양주 1병, 계절 과일안주, 맥주 및 음료 기본 세팅이 포함됩니다. 여기에 R/T(룸비) 50,000원과 T/C(인당 120,000원)가 투명하게 합산되며, 고객 동의 없는 추가 주류나 연장 청구는 일절 없습니다.',
  },
  {
    q: '하루 평균 출근 인원과 초이스 피크 시간대는 언제인가요?',
    a: '평일·주말 기준 하루 평균 150명~200명 수준의 높은 출근율을 유지합니다. 가장 다양한 조를 보실 수 있는 피크 시간대는 저녁 20:30~01:00 사이이며, 조용한 비즈니스 접대나 여유로운 룸을 원하시면 18:00~20:30 방문을 추천합니다.',
  },
  {
    q: '당일 예약 없이 바로 방문해도 입실할 수 있나요?',
    a: '강남 달토는 대형 룸을 다수 보유해 대기 시간이 짧은 편이지만, 금·토요일 피크 시간대(21:00~24:00)에는 룸이 빠르게 찰 수 있습니다. 출발 30분~1시간 전에 전화나 문자로 인원·시간만 알려주시면 대기 없이 바로 입실하실 수 있게 룸을 미리 확보해 드립니다.',
  },
  {
    q: '정확한 위치와 주차(발렛), 픽업 서비스는 어떻게 이용하나요?',
    a: '위치는 서울 강남구 역삼동 604-11 삼정호텔이며, 9호선 언주역 8번 출구에서 도보 3분, 신논현역 4번 출구에서 도보 7분 거리입니다. 자차 방문 시 호텔 발렛파킹 이용이 가능하며, 강남권 내 이동이 번거로우신 예약 고객께는 상황에 맞춰 픽업 서비스도 지원해 드립니다.',
  },
  {
    q: '카드 결제나 계좌이체, 영수증 처리도 가능한가요?',
    a: '네, 현금·신용카드·계좌이체 모두 가능하며 사전 안내드린 정찰 기준으로 동일하게 투명 정산됩니다. 법인카드나 영수증 처리가 필요하신 경우 문의 시 미리 말씀해 주시면 매끄럽게 안내해 드립니다.',
  },
];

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

export default function GuideFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="guide" aria-labelledby="guide-heading" className="py-28 md:py-32 bg-brand-black relative border-t border-white/5">
      <div className="container mx-auto px-6">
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

        {/* Part 3: FAQ 자주 묻는 질문 */}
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
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-base md:text-lg font-bold text-white">
                      <span className="text-accent-cyan mr-2">Q.</span>
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-accent-cyan' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-gray-300 text-sm md:text-base leading-relaxed border-t border-white/5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
