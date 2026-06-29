import React from "react";
import { Shield, Sparkles, Sun, Award } from "lucide-react";

interface HeroProps {
  onNavigateToBooking: () => void;
  onNavigateToAiCenter: () => void;
}

export default function Hero({ onNavigateToBooking, onNavigateToAiCenter }: HeroProps) {
  return (
    <div className="relative bg-brand-bg min-h-[85vh] flex items-center justify-center overflow-hidden py-16" id="hero-section">
      {/* Background Image with Warm Friendly Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/95 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=1920"
          alt="Rooftop garden playing dogs"
          className="w-full h-full object-cover opacity-25 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Floating abstract warm lights */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-brand-orange/5 blur-3xl z-5 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-yellow/10 blur-3xl z-5 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
        <div className="max-w-3xl space-y-8">
          
          {/* Top Pill Accent */}
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange-light px-4 py-2 rounded-full text-brand-orange" id="hero-accent-badge">
            <Sparkles className="h-4 w-4 text-brand-orange" />
            <span className="text-xs font-bold tracking-wider font-sans">
              부산시민공원 도보 5분, 중대형견 전문 맞춤 아카데미
            </span>
          </div>

          {/* Slogan Copy */}
          <div className="space-y-4">
            <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-brand-text leading-tight tracking-tight">
              크니까 더 사랑스럽다!<br className="hidden sm:inline" />{" "}
              듬직한 아이들의 완벽한 <span className="text-brand-orange">두 번째 집</span>
            </h1>
            <p className="font-sans text-brand-muted text-base sm:text-lg lg:text-xl font-medium leading-relaxed">
              중대형견을 위한 도심 속 100평 옥상 정원부터 맞춤형 전문 훈련, 스트레스 ZERO 안심 호텔링까지.<br className="hidden sm:inline" />{" "}
              내 아이의 넘치는 에너지가 행복한 미소가 되는 곳, <strong className="text-brand-orange font-bold">빅포클럽</strong>입니다.
            </p>
          </div>

          {/* Call to action buttons */}
          <div className="flex flex-col sm:flex-row gap-5" id="hero-buttons">
            <button
              id="hero-primary-cta"
              onClick={onNavigateToBooking}
              className="bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-4 rounded-2xl font-sans text-base font-bold transition-all shadow-[0_6px_0_0_#ea580c] active:translate-y-1 active:shadow-none text-center"
            >
              무료 기질평가 및 상담 예약
            </button>
            <button
              id="hero-secondary-cta"
              onClick={onNavigateToAiCenter}
              className="bg-white hover:bg-brand-orange-light/10 text-brand-text border-4 border-brand-orange-light px-8 py-3 rounded-2xl font-sans text-base font-bold transition-all text-center flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <BrainIcon className="h-5 w-5 text-brand-orange" />
              AI 행동 기질 진단 해보기
            </button>
          </div>

          {/* Naver Blog Link Badge */}
          <div className="flex items-center gap-3 text-xs font-semibold text-brand-muted bg-emerald-50/80 border border-emerald-200 p-3.5 rounded-2xl max-w-fit" id="hero-blog-badge">
            <span className="bg-[#03C75A] text-white px-2.5 py-1 rounded-md text-[10px] font-black tracking-wide shrink-0">NAVER BLOG</span>
            <span className="leading-relaxed">
              실제 등원생들의 생생한 하루 일과와 훈련 소식은{" "}
              <a 
                href="https://blog.naver.com/bigpawclub" 
                target="_blank" 
                rel="noreferrer" 
                className="text-[#03C75A] font-extrabold hover:underline inline-flex items-center gap-0.5"
              >
                빅포클럽 공식 블로그
              </a>
              에서 매일 새롭게 확인하실 수 있습니다!
            </span>
          </div>

          {/* Trust Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-brand-orange-light" id="trust-metrics-grid">
            <div className="flex items-center space-x-3 bg-white border border-brand-orange-light/70 p-3.5 rounded-2xl shadow-sm">
              <div className="bg-brand-orange/10 p-2 rounded-xl text-brand-orange">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-brand-text leading-tight">100평 옥상정원</h4>
                <p className="text-[10px] text-brand-muted font-bold mt-0.5">야외 런 & 외기욕</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-white border border-brand-orange-light/70 p-3.5 rounded-2xl shadow-sm">
              <div className="bg-brand-orange/10 p-2 rounded-xl text-brand-orange">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-brand-text leading-tight">1급 상주훈련사</h4>
                <p className="text-[10px] text-brand-muted font-bold mt-0.5">체벌 없는 긍정 강화</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-white border border-brand-orange-light/70 p-3.5 rounded-2xl shadow-sm">
              <div className="bg-brand-orange/10 p-2 rounded-xl text-brand-orange">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-brand-text leading-tight">24H 안전 위탁</h4>
                <p className="text-[10px] text-brand-muted font-bold mt-0.5">실시간 온습도 조절</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-white border border-brand-orange-light/70 p-3.5 rounded-2xl shadow-sm">
              <div className="bg-brand-orange/10 p-2 rounded-xl text-brand-orange">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-brand-text leading-tight">의료 MOU 체결</h4>
                <p className="text-[10px] text-brand-muted font-bold mt-0.5">긴급 대응 핫라인</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Inline fallback for Brain Icon if not imported
function BrainIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z" />
    </svg>
  );
}
