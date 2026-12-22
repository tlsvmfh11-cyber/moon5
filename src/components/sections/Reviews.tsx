import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const reviews = [
  {
    content: '강남 달토 처음이었는데 평일 저녁 9시 기준 출근 인원이 정말 많아서 여러 조 보고 선택하기 편했습니다. 하이퍼블릭이 이런 구조구나 바로 이해됐어요.',
    tag: '첫 방문 · 1부 피크',
    meta: '2인 방문 · 언주역 도보 이용',
  },
  {
    content: '예전에 달리는토끼, 런닝레빗으로 알던 곳인데 지금은 달토라고 하더군요. 삼정호텔 위치와 투명한 운영 방식은 그대로라서 익숙하고 만족스러웠습니다.',
    tag: '재방문 고객',
    meta: '3인 모임 · 사전 룸 예약',
  },
  {
    content: '혼자 방문이라 처음엔 조금 긴장했는데 담당이 입실부터 초이스, 마무리까지 계속 챙겨줘서 전혀 어색하지 않았습니다. 1인 총액 33만원 정확히 맞았습니다.',
    tag: '혼자 방문 (1인)',
    meta: '1인 방문 · 1부 초반(19:30)',
  },
  {
    content: '들어가기 전에 기본 주대 16만원, R/T 5만원, T/C 12만원을 딱 잘라 설명해줘서 마음이 놓였습니다. 계산할 때 말 바뀌는 일 없이 깔끔했습니다.',
    tag: '정찰제 가격 만족',
    meta: '비즈니스 접대 · 카드 결제',
  },
  {
    content: '새벽 2시쯤 2차로 급하게 문의했는데 2부도 운영해서 바로 입실할 수 있었습니다. 늦은 시간인데도 룸 컨디션이 쾌적하고 응대가 빨랐습니다.',
    tag: '2부 심야 방문',
    meta: '2인 2차 · 새벽 02:00 입실',
  },
  {
    content: '강남역 쪽에서 이동이 애매했는데 미리 말씀드리니 픽업까지 깔끔하게 도와주셨습니다. 호텔 발렛도 편해서 거래처 모실 때 자주 이용합니다.',
    tag: '픽업 · 발렛 이용',
    meta: '4인 단체 · 비즈니스 모임',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="py-28 md:py-32 relative overflow-hidden">
      {/* Background with Blur */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/dalto5.webp"
          alt="강남 달토 실제 이용 후기 배경"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-black/85 backdrop-blur-sm" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent-purple font-bold tracking-wider text-sm mb-4 block">후기</span>
          <h2 id="reviews-heading" className="text-3xl md:text-5xl font-bold text-white mb-4">
            실제 이용자 기준 방문 후기
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">
            1인 방문, 비즈니스 접대, 2부 심야 모임까지 실제 방문 고객들이 남긴 현장 체감 후기입니다.
          </p>
          <div className="w-20 h-1 bg-white mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.article
              key={review.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-[#111]/95 p-8 hover:bg-[#161616] transition-colors border border-white/10 rounded-2xl group flex flex-col justify-between"
            >
              <div>
                <Quote className="text-accent-purple mb-5 w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity" />
                <p className="text-gray-300 text-base leading-relaxed mb-6">
                  "{review.content}"
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                <span className="text-xs text-gray-500">{review.meta}</span>
                <span className="text-xs font-bold px-3 py-1 bg-white/10 text-gray-300 rounded-full flex-shrink-0">
                  {review.tag}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
