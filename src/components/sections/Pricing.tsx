import { motion } from 'framer-motion';
import { Check, Clock, ShieldCheck, CreditCard } from 'lucide-react';

const personEstimates = [
  {
    people: '1인 방문 (혼자)',
    liquor: '160,000원',
    rt: '50,000원',
    tc: '120,000원 (1명)',
    total: '330,000원',
    perPerson: '330,000원',
  },
  {
    people: '2인 방문',
    liquor: '160,000원',
    rt: '50,000원',
    tc: '240,000원 (2명)',
    total: '450,000원',
    perPerson: '225,000원',
  },
  {
    people: '3인 방문',
    liquor: '160,000원',
    rt: '50,000원',
    tc: '360,000원 (3명)',
    total: '570,000원',
    perPerson: '190,000원',
  },
  {
    people: '4인 방문',
    liquor: '160,000원',
    rt: '50,000원',
    tc: '480,000원 (4명)',
    total: '690,000원',
    perPerson: '172,500원',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-28 md:py-32 relative flex items-center">
      {/* Background with Blur */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/dalto4.jpg"
          alt="강남 달토 정찰제 주대 및 가격 안내 배경"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-14 items-start mb-16">
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent-gold font-bold tracking-wider text-sm mb-4 block">
              가격 · 주대 · 영업시간
            </span>
            <h2 id="pricing-heading" className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              강남 달토 정찰제 가격 구조와<br />
              영업시간을 투명하게 안내합니다
            </h2>
            <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed mb-8">
              <p>
                강남 달토(달리는토끼·런닝레빗)는 입실 전 <strong className="text-white">기본 주대·R/T·T/C 전체 금액을 먼저 고지</strong>하는 정찰제로 운영합니다. 요일이나 1부·2부 시간대 프로모션 여부에 따른 변동 사항도 문의 시점에 정확히 안내합니다.
              </p>
              <p>
                중요한 원칙은 <strong className="text-white">사전에 안내한 기준에서 단 1원도 벗어나지 않는 것</strong>입니다. 기본 양주 세트에는 12년산 양주 1병, 계절 과일안주, 맥주 및 음료 기본 세팅이 모두 포함됩니다.
              </p>
            </div>

            {/* 영업시간 요약 박스 */}
            <div className="bg-white/5 border border-accent-cyan/30 rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-2 text-accent-cyan font-bold mb-3">
                <Clock className="w-5 h-5" />
                <h3>강남 달토 영업시간 (365일 연중무휴)</h3>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm md:text-base">
                <div className="bg-black/40 rounded-lg p-3 border border-white/5">
                  <dt className="text-gray-400 text-xs mb-1">1부 정규 영업 (피크 출근)</dt>
                  <dd className="text-white font-bold">오후 18:00 ~ 익일 01:00</dd>
                </div>
                <div className="bg-black/40 rounded-lg p-3 border border-white/5">
                  <dt className="text-gray-400 text-xs mb-1">2부 심야 · 낮술 운영</dt>
                  <dd className="text-white font-bold">새벽 01:00 ~ 오후 15:00</dd>
                </div>
              </dl>
              <p className="text-gray-400 text-xs mt-3">
                * 실시간 룸 현황 및 출근 인원 문의는 24시간 전화·문자·텔레그램으로 즉시 응대합니다.
              </p>
            </div>

            <ul className="space-y-3">
              {[
                '입실 전 정찰제 견적 고지 — 설명 없는 추가 비용 0원',
                '12년산 양주 1병 + 과일안주 + 맥주·음료 기본 세트 포함',
                '현금·카드·계좌이체 동일 투명 정산 및 영수증 안내',
                '달리는토끼·런닝레빗 시절부터 유지된 정직한 운영 방식',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-base md:text-lg text-white/90">
                  <Check className="w-5 h-5 text-accent-gold flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl relative overflow-hidden">
              {/* Shine Effect */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-accent-gold/20 blur-[100px] rounded-full pointer-events-none" />

              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold text-white">달토 정찰제 견적 안내</h3>
                <span className="text-xs font-semibold text-accent-gold border border-accent-gold/40 px-3 py-1 rounded-full">
                  2026 기준
                </span>
              </div>
              <p className="text-gray-400 mb-8 text-sm">정찰제 기준 투명하고 정직한 가격 안내</p>

              <div className="space-y-5">
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div>
                    <span className="text-gray-200 text-lg font-medium block">기본 주대</span>
                    <span className="text-xs text-gray-400">12년산 양주 1병 + 과일안주 + 맥주·음료</span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-2xl font-bold text-white">160,000</span>
                    <span className="text-sm text-gray-400 ml-1">원</span>
                  </div>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div>
                    <span className="text-gray-200 text-lg font-medium block">R/T (룸비)</span>
                    <span className="text-xs text-gray-400">프라이빗 룸 이용 및 전담 웨이터 케어</span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-2xl font-bold text-white">50,000</span>
                    <span className="text-sm text-gray-400 ml-1">원</span>
                  </div>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div>
                    <span className="text-gray-200 text-lg font-medium block">T/C</span>
                    <span className="text-xs text-gray-400">기본 1시간 기준 · 연장 여부 자유 선택</span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-2xl font-bold text-white">120,000</span>
                    <span className="text-sm text-gray-400 ml-1">원</span>
                  </div>
                </div>
                <div className="flex justify-between items-end pb-2">
                  <div>
                    <span className="text-gray-200 text-lg font-medium block">발렛 / 픽업</span>
                    <span className="text-xs text-gray-400">삼정호텔 발렛파킹 · 강남권 사전 픽업</span>
                  </div>
                  <span className="text-accent-gold font-bold text-lg flex-shrink-0">서비스 지원</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-accent-cyan" />
                  추가 강요·바가지 없음
                </span>
                <span className="flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-accent-gold" />
                  현금·카드·계좌이체 가능
                </span>
              </div>

              <div className="mt-8 text-center">
                <a
                  href="#contact"
                  className="inline-block w-full py-4 bg-accent-gold hover:bg-yellow-400 text-black font-bold text-lg rounded-xl transition-colors"
                >
                  오늘의 실시간 견적 · 룸 확인하기
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 인원별 예상 총액 시뮬레이션 표 (검색 의도 & 리치 스니펫 대응) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-black/60 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-10"
        >
          <div className="mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              강남 달토 인원별 예상 총액표 (기본 1시간 · 양주 1병 기준)
            </h3>
            <p className="text-gray-400 text-sm">
              1인 혼자 방문부터 4인 비즈니스 접대·모임까지 실제 결제 기준 예상 금액을 한눈에 확인하실 수 있습니다.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/15 text-gray-400 text-xs md:text-sm uppercase">
                  <th className="py-3 px-4 font-semibold">방문 인원</th>
                  <th className="py-3 px-4 font-semibold">기본 주대</th>
                  <th className="py-3 px-4 font-semibold">R/T (룸비)</th>
                  <th className="py-3 px-4 font-semibold">T/C (1시간)</th>
                  <th className="py-3 px-4 font-semibold text-accent-gold">예상 총액</th>
                  <th className="py-3 px-4 font-semibold text-accent-cyan">1인당 예상</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm md:text-base">
                {personEstimates.map((row) => (
                  <tr key={row.people} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-bold text-white">{row.people}</td>
                    <td className="py-4 px-4 text-gray-300">{row.liquor}</td>
                    <td className="py-4 px-4 text-gray-300">{row.rt}</td>
                    <td className="py-4 px-4 text-gray-300">{row.tc}</td>
                    <td className="py-4 px-4 font-bold text-accent-gold">{row.total}</td>
                    <td className="py-4 px-4 font-semibold text-accent-cyan">{row.perPerson}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs md:text-sm text-gray-400 leading-relaxed">
            * 위 표는 기본 주대(160,000원) + R/T(50,000원) + T/C(인당 120,000원) 기준 예시입니다. 시간 연장 시 T/C가 동일 기준으로 추가되며, 2부(새벽 01:00 이후) 방문이나 단체 예약 시 할인 적용 가능 여부를 문의 시 바로 안내해 드립니다.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
