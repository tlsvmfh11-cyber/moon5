import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from '../../lib/router';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);

  return (
    <section aria-label="강남 달토 메인 안내" className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-24 pb-24">
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/40 z-10" />
        <img
          src="/images/dalto1.webp"
          alt="강남 달토 하이퍼블릭 역삼동 삼정호텔 프리미엄 라운지"
          fetchPriority="high"
          decoding="async"
          className="w-full h-[120%] object-cover object-center"
        />
      </motion.div>

      {/* Content — immediate visibility for optimal LCP/FCP */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <div>
          <p className="text-accent-cyan tracking-[0.25em] text-sm md:text-base font-bold mb-5 uppercase">
            강남 하이퍼블릭 · 역삼동 삼정호텔
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight text-shadow-lg">
            강남 달토 예약안내
            <span className="block text-2xl md:text-3xl font-normal text-white/85 mt-4">
              달리는토끼 · 런닝레빗 정찰제 가격·주대
            </span>
          </h1>

          <p className="text-gray-200 max-w-2xl mx-auto text-base md:text-xl font-normal leading-relaxed mb-8 drop-shadow-md">
            하루 평균 150~200명 높은 출근율과 많은 룸을 기반으로<br className="hidden md:block" />
            기본 주대 16만원·R/T 5만원·T/C 12만원 정찰제 구조를 운영합니다.<br />
            현장에서 실제 안내하는 영업시간과 가격 그대로 정리했습니다.
          </p>

          {/* 핵심 정보 요약 바 (영업시간 / 가격 / 위치) */}
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 text-sm">
            <Link to="/location" className="glass-card rounded-xl px-4 py-3 flex items-center justify-center gap-2 text-gray-200 hover:border-accent-cyan/50 transition-colors">
              <Clock className="w-4 h-4 text-accent-cyan flex-shrink-0" />
              <span>연중무휴 18:00 ~ 15:00</span>
            </Link>
            <Link to="/price" className="glass-card rounded-xl px-4 py-3 flex items-center justify-center gap-2 text-gray-200 hover:border-accent-gold/50 transition-colors">
              <ShieldCheck className="w-4 h-4 text-accent-gold flex-shrink-0" />
              <span>기본 주대 16만 · 정찰제</span>
            </Link>
            <Link to="/location" className="glass-card rounded-xl px-4 py-3 flex items-center justify-center gap-2 text-gray-200 hover:border-accent-purple/50 transition-colors">
              <MapPin className="w-4 h-4 text-accent-purple flex-shrink-0" />
              <span>역삼동 604-11 삼정호텔</span>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="group relative px-10 py-4 bg-white text-black font-bold text-lg overflow-hidden transition-all hover:scale-105"
            >
              <span className="relative z-10">예약 · 실시간 문의</span>
              <div className="absolute inset-0 bg-accent-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
            </a>
            <Link
              to="/price"
              className="px-8 py-4 border border-white/30 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-sm inline-flex items-center gap-2"
            >
              <span>주대 계산기 · 상세 가격</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Down */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
