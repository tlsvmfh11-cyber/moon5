import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Send, Car, Clock, Users, MapPin, Train, Copy, Check } from 'lucide-react';
import { ADDRESS_DUAL, ADDRESS_ROAD, PHONE_DISPLAY, PHONE_TEL, TELEGRAM_URL } from '../../data/seoContent';

export default function Contact() {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  const handleCopy = (text: string, field: 'address' | 'phone') => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
      });
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-28 md:py-32 relative bg-brand-dark overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl mx-auto opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-purple/20 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* 픽업 서비스 · 오시는 길 · 예약 안내 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <span className="text-accent-cyan font-bold tracking-[0.25em] text-sm uppercase mb-5 block">
            오시는 길 · 영업시간 · 예약 안내
          </span>
          <h2 id="contact-heading" className="text-3xl md:text-5xl font-bold text-white mb-6">
            강남 달토 예약 및 오시는 길
          </h2>

          <p className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed">
            강남 달토는 365일 연중무휴(18:00~익일 15:00)로 운영되며,<br className="hidden md:block" />
            강남권 예약 고객께는 상황에 따라 픽업 및 발렛 안내도 지원합니다.
          </p>

          {/* 예약 시 필요한 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <Users className="w-8 h-8 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">방문 인원</h3>
              <p className="text-gray-400 text-sm">1인 혼자 방문 / 단체 모임 여부</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <Clock className="w-8 h-8 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">방문 예정 시간</h3>
              <p className="text-gray-400 text-sm">1부(18:00~01:00) / 2부(01:00~15:00)</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <Car className="w-8 h-8 text-accent-cyan mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">픽업 · 주차 여부</h3>
              <p className="text-gray-400 text-sm">강남권 픽업 또는 삼정호텔 발렛</p>
            </div>
          </div>

          {/* 위치 및 교통편 상세 박스 + 원클릭 복사 */}
          <div className="bg-black/50 border border-white/10 rounded-2xl p-6 md:p-8 mb-12 text-left grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-cyan flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-0.5">업장 위치 (도로명 · 지번 주소)</p>
                  <div className="flex items-center flex-wrap gap-2">
                    <p className="text-white font-bold">{ADDRESS_DUAL}</p>
                    <button
                      type="button"
                      onClick={() => handleCopy(ADDRESS_ROAD, 'address')}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-200 transition-colors"
                    >
                      {copiedField === 'address' ? <Check className="w-3.5 h-3.5 text-accent-cyan" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'address' ? '복사됨' : '주소 복사'}</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Train className="w-5 h-5 text-accent-purple flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">지하철 도보 안내</p>
                  <p className="text-gray-300 text-sm">
                    9호선 언주역 8번 출구 도보 3분 · 신논현역 4번 출구 도보 7분
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">영업시간 및 예약 상담</p>
                  <p className="text-white font-bold">연중무휴 18:00 ~ 익일 15:00</p>
                  <p className="text-gray-400 text-xs">전화·문자·텔레그램 24시간 실시간 응대</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent-cyan flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-0.5">대표 예약 직통 번호</p>
                  <div className="flex items-center flex-wrap gap-2">
                    <a href={`tel:${PHONE_TEL}`} className="text-white font-bold hover:text-accent-cyan transition-colors">
                      {PHONE_DISPLAY}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PHONE_DISPLAY, 'phone')}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-200 transition-colors"
                    >
                      {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-accent-cyan" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'phone' ? '복사됨' : '번호 복사'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-gray-400 mb-10">
            강남 달토는 달리는토끼, 런닝레빗, 러닝래빗, 달토가라오케로 알고 있던 분들도<br />
            부담 없이 실시간 출근 현황과 견적을 문의하실 수 있습니다.
          </p>

          {/* 연락 버튼 */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-20">
            <a
              href={`tel:${PHONE_TEL}`}
              className="w-full md:w-auto px-10 py-5 bg-white text-black font-bold text-xl rounded-full hover:bg-gray-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center justify-center gap-3"
            >
              <Phone className="w-6 h-6" />
              전화 문의 ({PHONE_DISPLAY})
            </a>
            <a
              href={`sms:${PHONE_TEL}`}
              className="w-full md:w-auto px-10 py-5 border border-white/20 bg-white/5 backdrop-blur-md text-white font-bold text-xl rounded-full hover:bg-white/10 transition-colors flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              문자 문의
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-10 py-5 bg-[#0088cc] text-white font-bold text-xl rounded-full hover:bg-[#006699] transition-colors flex items-center justify-center gap-3"
            >
              <Send className="w-6 h-6" />
              텔레그램
            </a>
          </div>
        </motion.div>

        {/* 마무리 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center border-t border-white/10 pt-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">마무리</h3>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              강남 달토 하이퍼블릭은<br />
              화려한 말로 포장하는 곳이 아닙니다.
            </p>
            <p className="text-white font-medium">
              출근율, 정찰제 구조, 담당 역할<br />
              이 세 가지가 맞아떨어져야 만족도가 나옵니다.
            </p>
            <p>
              궁금한 게 있으면 오기 전에 물어보세요.<br />
              <strong className="text-accent-cyan">그게 제일 정확합니다.</strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
