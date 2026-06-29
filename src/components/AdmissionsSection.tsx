import { useState } from "react";
import { PRICING_DAYCARE, PRICING_HOTEL, FAQS } from "../data";
import { 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  HelpCircle, 
  Users, 
  Search, 
  Activity, 
  ShieldCheck, 
  GraduationCap
} from "lucide-react";

interface AdmissionsSectionProps {
  onNavigateToBooking: () => void;
}

export default function AdmissionsSection({ onNavigateToBooking }: AdmissionsSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const steps = [
    {
      num: "01",
      title: "상담 접수",
      desc: "온라인 또는 유선전화로 방문 희망 일정을 예약하고, 반려견의 이름/나이/성향 등 기본 프로필을 사전 제출해 주시면 상담 데이터로 활용합니다.",
      icon: Users,
    },
    {
      num: "02",
      title: "전문 기질 평가",
      desc: "훈련사와 단독 1:1 대면하여 낯선 실내/옥상 환경, 사람의 접근, 타 반려견 대면 등에 관한 민감 자극 반응 및 공격성을 꼼꼼히 관찰 평가합니다.",
      icon: Search,
    },
    {
      num: "03",
      title: "적응 프로그램",
      desc: "정식 입학 전 1회에서 3회에 걸쳐 반나절 단기 등원을 진행하며, 유치원의 규칙적인 시간표(특히 낮잠 시간 및 단단체 런)에 안정적으로 녹아드는지 검증합니다.",
      icon: Activity,
    },
    {
      num: "04",
      title: "정식 입학 합격",
      desc: "종합 입학 평가를 무사 통과 시, 빅포클럽 고유의 고품격 안심 멤버십 고유 코드를 발급해 드리고 매주 규칙적인 안심 등원을 공식 개시합니다.",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="space-y-24 py-10" id="admissions-section">
      {/* Intro */}
      <section className="text-center max-w-2xl mx-auto space-y-4" id="admissions-intro">
        <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
          Step-by-Step Admissions Guide
        </span>
        <h1 className="font-sans font-black text-3xl sm:text-4xl text-brand-text tracking-tight">
          입학 및 이용 안내
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed font-medium">
          대형견들의 안전사고 예방을 위하여 빅포클럽은 철저한 사전 평가 및 적응 과정을 의무화하고 있습니다. 이는 내 반려견뿐 아니라 함께 노는 친구 모두를 보호하기 위한 건강한 약속입니다.
        </p>
      </section>

      {/* 4-Step Admissions Process (Step bar) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="admissions-steps">
        <div className="text-center mb-12">
          <h2 className="text-xl font-black font-sans text-brand-text flex items-center justify-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-orange" />
            과학적이고 엄격한 4단계 프리미엄 입학 절차
          </h2>
          <p className="text-xs text-brand-muted font-bold mt-1">체급에 관계없는 완벽한 안전 확보를 위한 검증 라운드</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6" id="admission-steps-grid">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx} 
                id={`admission-step-${idx}`}
                className="bg-white border-2 border-brand-orange-light hover:border-brand-orange rounded-3xl p-6 relative transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                {/* Step Num Floating */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono font-black text-5xl text-brand-orange/10">
                    {step.num}
                  </span>
                  <div className="bg-brand-orange/10 p-2.5 rounded-xl text-brand-orange">
                    <IconComp className="h-5 w-5" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-sans font-black text-base text-brand-text">
                    STEP {step.num}. {step.title}
                  </h3>
                  <p className="text-brand-muted text-xs sm:text-sm font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Guide (Tables) */}
      <section className="bg-white py-16 border-y-4 border-brand-orange-light/50 -mx-4 px-4 sm:mx-0 sm:px-0" id="admissions-pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
              합리적인 이용 요금표 안내
            </h2>
            <p className="text-brand-muted text-sm font-bold mt-2">
              중대형견 전용 넓은 옥상 인프라 및 행동교정 훈련 비용이 모두 포함된 투명한 안심 가격 정책입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10" id="pricing-tables-row">
            {/* Daycare Table */}
            <div className="bg-brand-bg border-4 border-brand-orange-light rounded-3xl p-6 sm:p-8" id="pricing-daycare-card">
              <div className="flex items-center justify-between border-b-2 border-brand-orange-light pb-4 mb-6">
                <h3 className="font-sans font-black text-lg text-brand-text">유치원 데일리 케어 (하루 이용권)</h3>
                <span className="text-brand-orange text-xs font-bold bg-brand-orange-light px-2.5 py-1 rounded-md">8시 등원 - 18시 하원</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b-2 border-brand-orange-light text-brand-muted font-bold">
                      <th className="py-3 px-2">반려견 체중 (몸무게)</th>
                      <th className="py-3 px-2 text-right">금액 (원)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-orange-light/50">
                    {PRICING_DAYCARE.map((item, index) => (
                      <tr key={index} className="hover:bg-brand-orange-light/20 transition-colors">
                        <td className="py-4 px-2">
                          <p className="font-bold text-brand-text">{item.weight}</p>
                          <p className="text-xs text-brand-muted font-bold mt-0.5">{item.description}</p>
                        </td>
                        <td className="py-4 px-2 text-right font-mono font-bold text-brand-orange text-base">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-brand-muted mt-6 font-bold leading-relaxed">
                * 매주 주 2회 또는 주 3회 정기 멤버십 가입 시, 10% 추가 선할인 및 전용 셔틀버스 우선 승하차 혜택이 적용됩니다. (기질 평가 시 현장 상세 상담 가능)
              </p>
            </div>

            {/* Hoteling Table */}
            <div className="bg-brand-bg border-4 border-brand-orange-light rounded-3xl p-6 sm:p-8" id="pricing-hotel-card">
              <div className="flex items-center justify-between border-b-2 border-brand-orange-light pb-4 mb-6">
                <h3 className="font-sans font-black text-lg text-brand-text">안심 호텔링 (1박 기준 수면 케어)</h3>
                <span className="text-brand-orange text-xs font-bold bg-brand-orange-light px-2.5 py-1 rounded-md">24시 상주 관리 포함</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b-2 border-brand-orange-light text-brand-muted font-bold">
                      <th className="py-3 px-2">반려견 체중 (몸무게)</th>
                      <th className="py-3 px-2 text-right">금액 (원)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-orange-light/50">
                    {PRICING_HOTEL.map((item, index) => (
                      <tr key={index} className="hover:bg-brand-orange-light/20 transition-colors">
                        <td className="py-4 px-2">
                          <p className="font-bold text-brand-text">{item.weight}</p>
                          <p className="text-xs text-brand-muted font-bold mt-0.5">{item.description}</p>
                        </td>
                        <td className="py-4 px-2 text-right font-mono font-bold text-brand-orange text-base">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-brand-muted mt-6 font-bold leading-relaxed">
                * 호텔 숙박일 3박 이상 장기 위탁 시, 1회 '클리커 목욕 & 위생 미용' 서비스가 기본 무상 탑재됩니다. 2마리 다견 위탁의 경우 패밀리 룸 10% 중복 할인 제공.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6" id="admissions-faqs">
        <div className="text-center mb-12">
          <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
            자주 묻는 질문 (FAQ)
          </h2>
          <p className="text-brand-muted text-sm font-bold mt-2">
            입학 절차나 시설 관리 등에 관한 궁금한 사항들을 친절하고 정직하게 투명 답변해 드립니다.
          </p>
        </div>

        <div className="space-y-4" id="faqs-accordion-list">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIdx === index;
            return (
              <div 
                key={index} 
                id={`faq-item-${index}`}
                className="bg-white border-2 border-brand-orange-light rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 text-brand-text hover:text-brand-orange focus:outline-none transition-colors"
                >
                  <span className="font-black text-sm sm:text-base font-sans flex items-center gap-2.5">
                    <HelpCircle className="h-5 w-5 text-brand-orange shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-brand-muted shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-brand-muted shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-brand-muted border-t-2 border-brand-orange-light/50 text-sm leading-relaxed animate-slide-down">
                    <p className="bg-brand-bg p-4 rounded-xl border border-brand-orange-light font-bold">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-brand-muted font-bold mb-4">원하는 질문 답변이 아직 부족하신가요?</p>
          <button
            id="faq-cta-booking"
            onClick={onNavigateToBooking}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white px-6 py-3.5 rounded-2xl font-sans text-sm font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none"
          >
            1대1 상담 전담 훈련사 배정 문의하기
          </button>
        </div>
      </section>
    </div>
  );
}
