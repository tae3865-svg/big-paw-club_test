import React, { useState } from "react";
import { SCHEDULE, PRICING_DAYCARE, PRICING_HOTEL } from "../data";
import { 
  CheckCircle, 
  Sparkles, 
  Moon, 
  Activity, 
  Sun, 
  Heart, 
  Calendar,
  Lock,
  Music,
  Thermometer,
  Eye,
  Scissors,
  Bath,
  ArrowRight,
  ShieldCheck,
  Check,
  Award,
  Clock
} from "lucide-react";

export default function ProgramsSection() {
  const [selectedTab, setSelectedTab] = useState<"kindergarten" | "hotel" | "grooming">("kindergarten");

  // Map icons for the timeline scheduler
  const iconMap: { [key: string]: any } = {
    CalendarCheck: Calendar,
    Sun: Sun,
    Sparkles: Sparkles,
    Moon: Moon,
    Activity: Activity,
    Heart: Heart,
  };

  const serviceTabs = [
    { id: "kindergarten", label: "중대형견 안심 유치원", icon: Calendar, tag: "사회성 & 에너지 해소" },
    { id: "hotel", label: "스트레스 ZERO 호텔링", icon: Moon, tag: "24시간 안심 케어" },
    { id: "grooming", label: "릴렉스 탄산 스파 & 미용", icon: Scissors, tag: "대형견 전문 카밍 미용" },
  ];

  // Manual grooming prices since they are customized
  const PRICING_GROOMING = [
    { weight: "10kg 미만 소중형견", bath: "45,000원", groom: "80,000원", desc: "기본 목욕스파 / 가위컷 미용 기준" },
    { weight: "10kg 이상 ~ 20kg 미만", bath: "60,000원", groom: "110,000원", desc: "중대형견 이중모 케어 및 탄산 욕조 세정" },
    { weight: "20kg 이상 ~ 35kg 미만", bath: "80,000원", groom: "150,000원", desc: "라지 욕조 스파 및 전신 가위컷 케어" },
    { weight: "35kg 이상 초대형견", bath: "110,000원", groom: "200,000원 ~", desc: "체중 무제한, 2인 전담 협동 안심 안전 미용" },
  ];

  return (
    <div className="space-y-16 py-10" id="programs-section">
      {/* Intro */}
      <section className="text-center max-w-3xl mx-auto space-y-4 animate-fade-in" id="programs-intro">
        <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
          Premium Care Services
        </span>
        <h1 className="font-sans font-black text-3xl sm:text-4xl text-brand-text tracking-tight">
          빅포클럽 품격 케어 서비스 상세 소개
        </h1>
        <p className="text-brand-muted text-sm sm:text-base leading-relaxed font-medium">
          크고 듬직한 우리 아이들의 타고난 특성과 에너지를 완벽하게 존중하여 설계했습니다.<br className="hidden sm:inline" />{" "}
          유치원 등원부터 위탁 호텔링, 저자극 스파 미용까지 훈련사들과 안심하고 동행하세요.
        </p>
      </section>

      {/* Elegant Interactive Service GNB Tabs */}
      <section className="max-w-5xl mx-auto" id="programs-tab-navigation">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="service-tabs-grid">
          {serviceTabs.map((tab) => {
            const IconComp = tab.icon;
            const isSelected = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`flex items-center space-x-4 p-5 rounded-3xl border-3 text-left transition-all duration-300 relative ${
                  isSelected
                    ? "bg-white border-brand-orange shadow-[0_6px_0_0_#ea580c]"
                    : "bg-white/60 border-brand-orange-light/50 hover:border-brand-orange hover:bg-white"
                }`}
                id={`btn-tab-${tab.id}`}
              >
                <div className={`p-3.5 rounded-2xl ${isSelected ? "bg-brand-orange text-white" : "bg-brand-bg text-brand-orange"}`}>
                  <IconComp className="h-6 w-6" />
                </div>
                <div>
                  <span className={`text-[10px] font-black uppercase tracking-wider block ${isSelected ? "text-brand-orange" : "text-brand-muted"}`}>
                    {tab.tag}
                  </span>
                  <span className="font-sans font-black text-base text-brand-text block mt-0.5">
                    {tab.label}
                  </span>
                </div>
                {isSelected && (
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 bg-brand-orange/10 text-brand-orange p-1 rounded-full">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Dynamic Render Service Content */}
      <div className="space-y-20" id="service-tab-content-container">
        
        {/* TAB 1: KINDERGARTEN */}
        {selectedTab === "kindergarten" && (
          <div className="space-y-16 animate-fade-in" id="content-kindergarten">
            
            {/* 1. Características and graphic */}
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-brand-orange text-xs font-sans font-bold bg-brand-orange/10 px-3 py-1 rounded-full inline-block">
                  Kindergarten Core Features
                </span>
                <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
                  체계적인 옥상 놀이와 사회성 맞춤 케어
                </h2>
                <p className="text-brand-muted text-sm sm:text-base leading-relaxed font-semibold">
                  대형견들의 스트레스 해소는 단조로운 실내 감금이 아닌 넓은 하늘 아래에서의 자유로운 달리기와 규칙적인 예절 교육에 있습니다.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      title: "1일 2회 루프탑 모닝&애프터눈 런",
                      desc: "100평 독점 야외 하늘 정원에서 전문 훈련사 동반 하에 원 없이 뛰어노는 전속력 우다다 시간 보장.",
                    },
                    {
                      title: "부정 습관 완화 및 행동 교정",
                      desc: "산책 시 줄당김, 초인종 흥분, 대견 방어 짖음 등을 긍정강화 리워드 방식으로 완벽 개선 교육.",
                    },
                    {
                      title: "정교한 일일 보고서 (카톡 전송)",
                      desc: "배변 체크, 컨디션, 훈련 진행 상태 및 노즈워크 활동 고화질 사진 3매 이상을 모바일 알림장으로 송출.",
                    },
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-3.5">
                      <div className="bg-brand-orange/10 text-brand-orange p-1.5 rounded-lg shrink-0 mt-0.5">
                        <CheckCircle className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="font-sans font-black text-sm text-brand-text">{feat.title}</h4>
                        <p className="text-xs text-brand-muted mt-0.5 font-semibold leading-relaxed">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 mt-10 lg:mt-0 relative">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800"
                  alt="Kindergarten Activity"
                  className="w-full h-80 sm:h-96 object-cover rounded-3xl shadow-md border-4 border-brand-orange-light"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 via-transparent to-transparent rounded-3xl" />
                <span className="absolute bottom-4 left-4 bg-white border border-brand-orange-light px-3 py-1.5 rounded-xl text-[11px] font-black text-brand-orange flex items-center gap-1.5 shadow-sm">
                  <Award className="h-3.5 w-3.5" />
                  훈련사 상시 동반 1등급 사회화 놀이
                </span>
              </div>
            </div>

            {/* 2. Timeline scheduler */}
            <div className="bg-white p-8 rounded-3xl border-4 border-brand-orange-light/80" id="kindergarten-timeline-box">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h3 className="font-sans font-black text-lg sm:text-xl text-brand-text flex items-center justify-center gap-2">
                  <Clock className="h-5 w-5 text-brand-orange" />
                  유치원 표준 표준 일과표 (Daily Timeline)
                </h3>
                <p className="text-xs text-brand-muted font-bold mt-1">
                  아이들의 신체 리듬과 심리 안정을 극대화하는 행동 교정 기준표입니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SCHEDULE.map((item, index) => {
                  const IconComp = iconMap[item.icon] || Calendar;
                  return (
                    <div
                      key={index}
                      className="bg-brand-bg border-2 border-brand-orange-light/60 hover:border-brand-orange p-5 rounded-2xl transition-all duration-300 flex flex-col justify-between space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] font-black text-brand-orange bg-brand-orange/5 border border-brand-orange-light/60 px-2 py-0.5 rounded-md">
                          {item.time}
                        </span>
                        <div className="bg-white p-1.5 rounded-lg border border-brand-orange-light text-brand-orange">
                          <IconComp className="h-4 w-4" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-sans font-black text-sm text-brand-text">{item.name}</h4>
                        <p className="text-[11px] text-brand-muted leading-relaxed font-semibold mt-1">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Pricing day care */}
            <div className="space-y-6" id="kindergarten-pricing">
              <div className="text-center">
                <h3 className="font-sans font-black text-lg sm:text-xl text-brand-text">체중별 유치원 이용 요금</h3>
                <p className="text-xs text-brand-muted font-bold mt-1">대형견 체급 한계가 없는 합리적이고 정직한 데일리 위탁 기준</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                {PRICING_DAYCARE.map((item, index) => (
                  <div key={index} className="bg-white border-2 border-brand-orange-light hover:border-brand-orange rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-sm">
                    <div>
                      <span className="text-[10px] text-brand-orange font-bold font-mono">WEIGHT RANGE</span>
                      <h4 className="font-sans font-black text-base text-brand-text mt-0.5">{item.weight}</h4>
                    </div>
                    <div className="border-t border-brand-orange-light pt-3">
                      <p className="text-xs text-brand-muted font-bold">{item.description}</p>
                      <p className="text-lg font-black text-brand-orange mt-2">{item.price}<span className="text-xs text-brand-muted font-bold"> / 1일</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Steps flow */}
            <div className="bg-brand-orange/5 py-10 rounded-3xl border-2 border-brand-orange/10 p-6 md:p-10" id="kindergarten-flow">
              <div className="text-center max-w-xl mx-auto mb-8">
                <h3 className="font-sans font-black text-lg text-brand-text">유치원 이용 안내 및 입학 절차</h3>
                <p className="text-xs text-brand-muted font-bold mt-1">안전하고 행복한 유치원 생활을 위해 100% 사전 예약 기질 평가를 실시합니다.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {[
                  {
                    step: "01",
                    title: "기질평가 상담 예약",
                    desc: "웹사이트 예약 폼 혹은 전화 상담을 통해 무료 기질평가 방문일을 확정합니다.",
                  },
                  {
                    step: "02",
                    title: "방문 및 성향 분석 테스트",
                    desc: "상주 수석 훈련사와 대인·대견 사교성, 환경 흥분도 반응을 정밀 평가합니다. (약 45분 소요)",
                  },
                  {
                    step: "03",
                    title: "맞춤형 정기 등원 개시",
                    desc: "사회성 레벨과 보색 진단에 맞춰 최적 등원 횟수(주 2/3/5회) 배정 후 첫 등원을 시작합니다.",
                  },
                ].map((item, index) => (
                  <div key={index} className="bg-white border-2 border-brand-orange-light p-6 rounded-2xl relative shadow-sm">
                    <span className="font-mono text-3xl font-black text-brand-orange/20 absolute right-5 top-5">
                      {item.step}
                    </span>
                    <h4 className="font-sans font-black text-sm text-brand-text">{item.title}</h4>
                    <p className="text-xs text-brand-muted font-semibold leading-relaxed mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: HOTELING */}
        {selectedTab === "hotel" && (
          <div className="space-y-16 animate-fade-in" id="content-hotel">
            
            {/* 1. Características and graphic */}
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2">
                <img
                  src="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800"
                  alt="Premium Hotel Room"
                  className="w-full h-80 sm:h-96 object-cover rounded-3xl shadow-md border-4 border-brand-orange-light"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 via-transparent to-transparent rounded-3xl" />
                <span className="absolute bottom-4 left-4 bg-white border border-brand-orange-light px-3 py-1.5 rounded-xl text-[11px] font-black text-brand-orange flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  연중무휴 밤새 안심 교대 상주 수면 케어
                </span>
              </div>

              <div className="lg:col-span-6 space-y-6 order-1">
                <span className="text-brand-orange text-xs font-sans font-bold bg-brand-orange/10 px-3 py-1 rounded-full inline-block">
                  Premium Hotel Features
                </span>
                <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
                  낮에는 활기찬 유치원, 밤에는 아늑한 개별 안심룸
                </h2>
                <p className="text-brand-muted text-sm sm:text-base leading-relaxed font-semibold">
                  가둬두기만 하는 위탁소는 대형견에게 큰 외로움과 스트레스를 줍니다. 빅포클럽의 호텔링은 활동과 사색을 정교하게 결합합니다.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: Music,
                      title: "수면 사운드 테라피",
                      desc: "취침 전용 무드 조명 및 안정감을 주는 클래식 전용 채널 24H 송출.",
                    },
                    {
                      icon: Thermometer,
                      title: "마이크로 온/습도 제어",
                      desc: "열이 많아 헐떡이기 쉬운 중대형견 맞춤 온도 및 미세 습도 조절 제어.",
                    },
                    {
                      icon: Lock,
                      title: "완벽 마감 안심 독채룸",
                      desc: "소리 통과가 최소화된 철저한 격리형 개별 룸으로 짖음 전염 차단.",
                    },
                    {
                      icon: Eye,
                      title: "야간 실시간 관제 연동",
                      desc: "CCTV 화면을 인공지능이 감지하며 비상 상황 발생 시 상주 요원 즉각 대응.",
                    },
                  ].map((feat, idx) => {
                    const FeatIcon = feat.icon;
                    return (
                      <div key={idx} className="bg-white border-2 border-brand-orange-light p-4 rounded-xl flex items-start space-x-3.5 shadow-sm">
                        <div className="bg-brand-orange/10 text-brand-orange p-1.5 rounded-lg shrink-0 mt-0.5">
                          <FeatIcon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-black text-xs sm:text-sm text-brand-text">{feat.title}</h4>
                          <p className="text-[10px] sm:text-xs text-brand-muted font-bold mt-0.5 leading-normal">{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2. Hoteling Benefits Card */}
            <div className="bg-white p-8 rounded-3xl border-4 border-brand-orange-light/80 flex flex-col md:flex-row gap-8 items-center" id="hotel-included-benefits">
              <div className="bg-brand-orange/10 p-6 rounded-2xl text-center md:w-1/3 shrink-0">
                <span className="font-mono text-xs font-black text-brand-orange bg-white border border-brand-orange-light/55 px-3 py-1 rounded-full uppercase">
                  Included Special Benefit
                </span>
                <p className="text-3xl font-black text-brand-orange mt-3">FREE</p>
                <h4 className="font-sans font-black text-base text-brand-text mt-1">유치원 프로그램 전액 무상 연동</h4>
              </div>
              <div className="space-y-3">
                <h4 className="font-sans font-black text-base text-brand-text">호텔 투숙 아이들을 위한 특별 낮 일과 케어</h4>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-semibold">
                  호텔링에 머무르는 모든 반려견은 낮 시간 동안 좁은 방에 갇혀있지 않습니다. 유치원 정규반 친구들과 100% 동일하게 <strong>옥상 잔디 정원 모닝 런, 긍정 강화 사회성 놀이, 후각 자극 노즈워크 그룹 어질리티 등 전 과정에 무상으로 동참</strong>하여 에너지를 완벽 발산합니다.
                </p>
              </div>
            </div>

            {/* 3. Pricing Hotel */}
            <div className="space-y-6" id="hotel-pricing">
              <div className="text-center">
                <h3 className="font-sans font-black text-lg sm:text-xl text-brand-text">체중별 호텔링 수수료 및 가격</h3>
                <p className="text-xs text-brand-muted font-bold mt-1">1박(24시간) 기준이며, 안심 케어 및 유치원 연동 리포트 전면 포함 가격</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                {PRICING_HOTEL.map((item, index) => (
                  <div key={index} className="bg-white border-2 border-brand-orange-light hover:border-brand-orange rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-sm">
                    <div>
                      <span className="text-[10px] text-brand-orange font-bold font-mono">ROOM LEVEL</span>
                      <h4 className="font-sans font-black text-base text-brand-text mt-0.5">{item.weight}</h4>
                    </div>
                    <div className="border-t border-brand-orange-light pt-3">
                      <p className="text-xs text-brand-muted font-bold">{item.description}</p>
                      <p className="text-lg font-black text-brand-orange mt-2">{item.price}<span className="text-xs text-brand-muted font-bold"> / 1박</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Steps flow */}
            <div className="bg-brand-orange/5 py-10 rounded-3xl border-2 border-brand-orange/10 p-6 md:p-10" id="hotel-flow">
              <div className="text-center max-w-xl mx-auto mb-8">
                <h3 className="font-sans font-black text-lg text-brand-text">호텔링 안심 이용 프로세스</h3>
                <p className="text-xs text-brand-muted font-bold mt-1">아이들이 타지에서 낯설어하지 않도록 세밀한 사전 수거 및 세팅 절차를 준수합니다.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {[
                  {
                    step: "01",
                    title: "일정 및 침구 준비물 상담",
                    desc: "투숙 희망 일정과 주식 사료, 애착 담요 등 집안 냄새가 묻어있는 애착품 세팅을 의논합니다.",
                  },
                  {
                    step: "02",
                    title: "성향 평가 (기질평가 미해당 시)",
                    desc: "처음 방문하는 반려견은 입소 당일 행동교정사와 최소 30분 성격 진단을 마쳐야 입소가 가능합니다.",
                  },
                  {
                    step: "03",
                    title: "안심 케어 및 취침 보고",
                    desc: "낮에는 유치원에서 뛰어놀고, 오후 8시 룸 입소 후 훈련사가 야간 온습도와 수면을 수시로 카톡 보고합니다.",
                  },
                ].map((item, index) => (
                  <div key={index} className="bg-white border-2 border-brand-orange-light p-6 rounded-2xl relative shadow-sm">
                    <span className="font-mono text-3xl font-black text-brand-orange/20 absolute right-5 top-5">
                      {item.step}
                    </span>
                    <h4 className="font-sans font-black text-sm text-brand-text">{item.title}</h4>
                    <p className="text-xs text-brand-muted font-semibold leading-relaxed mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: GROOMING */}
        {selectedTab === "grooming" && (
          <div className="space-y-16 animate-fade-in" id="content-grooming">
            
            {/* 1. Características and graphic */}
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-brand-orange text-xs font-sans font-bold bg-brand-orange/10 px-3 py-1 rounded-full inline-block">
                  Calming Spa & Premium Grooming
                </span>
                <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
                  테이블 묶음이 없는 스트레스 제로 카밍 미용
                </h2>
                <p className="text-brand-muted text-sm sm:text-base leading-relaxed font-semibold">
                  물과 미용 도구를 두려워하는 대형견의 마음을 먼저 보살핍니다. 강압적으로 묶거나 억압하지 않고 천천히 교감하는 수압 스파와 모질 케어입니다.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      icon: Bath,
                      title: "특대형 수압 버블 탄산 스파 욕조",
                      desc: "35kg 이상 초대형견도 안전하게 가로 누울 수 있는 광폭 탄산 욕조에서 모근 노폐물 전면 분해.",
                    },
                    {
                      icon: Scissors,
                      title: "1:1 소리 자극 순화 가위 미용",
                      desc: "미용 가위나 드라이어 소리에 예민한 중대형견을 위한 리워드 클리커 트레이닝 병행 케어.",
                    },
                    {
                      icon: Award,
                      title: "오가닉 아로마 테라피 샴푸",
                      desc: "민감성 피부염이나 잦은 엉킴이 발생하는 대형 이중모(사모예드, 쉽독 등) 전용 친환경 세정 진흙 팩.",
                    },
                  ].map((feat, idx) => {
                    const FeatIcon = feat.icon;
                    return (
                      <div key={idx} className="flex items-start space-x-3.5">
                        <div className="bg-brand-orange/10 text-brand-orange p-1.5 rounded-lg shrink-0 mt-0.5">
                          <FeatIcon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-black text-sm text-brand-text">{feat.title}</h4>
                          <p className="text-xs text-brand-muted mt-0.5 font-semibold leading-relaxed">{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 mt-10 lg:mt-0 relative">
                <img
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=800"
                  alt="Grooming Bath Spa"
                  className="w-full h-80 sm:h-96 object-cover rounded-3xl shadow-md border-4 border-brand-orange-light"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 via-transparent to-transparent rounded-3xl" />
                <span className="absolute bottom-4 left-4 bg-white border border-brand-orange-light px-3 py-1.5 rounded-xl text-[11px] font-black text-brand-orange flex items-center gap-1.5 shadow-sm">
                  <Scissors className="h-3.5 w-3.5" />
                  대형 이중모 전용 프리미엄 털 엉킴·각질 타파 케어
                </span>
              </div>
            </div>

            {/* 2. Bath & Grooming Pricing Table */}
            <div className="bg-white p-8 rounded-3xl border-4 border-brand-orange-light/80 space-y-6" id="grooming-pricing-box">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-sans font-black text-lg sm:text-xl text-brand-text">목욕 및 전체 미용 수수료 표</h3>
                <p className="text-xs text-brand-muted font-bold mt-1">대형견 전문 보조 훈련사 2인 전담 협동 안심 안전 진행 단가</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse" id="grooming-price-table">
                  <thead>
                    <tr className="border-b-2 border-brand-orange text-xs text-brand-muted uppercase tracking-wider font-bold">
                      <th className="py-3 px-4">체중 구간</th>
                      <th className="py-3 px-4">탄산 스파 + 위생 목욕</th>
                      <th className="py-3 px-4">가위컷 전체 미용</th>
                      <th className="py-3 px-4 hidden sm:table-cell">상세 지원 혜택 및 관리</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-orange-light/60 text-sm">
                    {PRICING_GROOMING.map((item, index) => (
                      <tr key={index} className="hover:bg-brand-orange-light/5 transition-colors">
                        <td className="py-4 px-4 font-black text-brand-text">{item.weight}</td>
                        <td className="py-4 px-4 font-bold text-brand-orange">{item.bath}</td>
                        <td className="py-4 px-4 font-black text-brand-orange-dark">{item.groom}</td>
                        <td className="py-4 px-4 text-xs text-brand-muted font-semibold hidden sm:table-cell">{item.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Steps flow */}
            <div className="bg-brand-orange/5 py-10 rounded-3xl border-2 border-brand-orange/10 p-6 md:p-10" id="grooming-flow">
              <div className="text-center max-w-xl mx-auto mb-8">
                <h3 className="font-sans font-black text-lg text-brand-text">목욕 스파 및 미용 예약 이용 안내</h3>
                <p className="text-xs text-brand-muted font-bold mt-1">강요나 속도보다 안전과 상호 신뢰를 높이기 위한 카밍 터치 프로세스를 준수합니다.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative" id="grooming-steps-grid">
                {[
                  {
                    step: "01",
                    title: "모색 및 이중모 맞춤 예약",
                    desc: "피부 예민도, 가위컷 디자인, 죽은 털 솎아내기(디셰딩) 유무를 유선 혹은 예약 폼에서 체크합니다.",
                  },
                  {
                    step: "02",
                    title: "터치 반응도 교감 측정",
                    desc: "본격적인 물 도포 전 드라이기 풍량, 미용대 위 발톱 가위 노출 등에 대한 반려견의 긴장도를 측정합니다 (10분 소요).",
                  },
                  {
                    step: "03",
                    title: "스트레스 제로 스파 진행",
                    desc: "중간중간 수분 간식을 급여하고 칭찬 교육을 병행하여 물에 대한 거부감 없이 평화롭고 조용하게 관리합니다.",
                  },
                ].map((item, index) => (
                  <div key={index} className="bg-white border-2 border-brand-orange-light p-6 rounded-2xl relative shadow-sm">
                    <span className="font-mono text-3xl font-black text-brand-orange/20 absolute right-5 top-5">
                      {item.step}
                    </span>
                    <h4 className="font-sans font-black text-sm text-brand-text">{item.title}</h4>
                    <p className="text-xs text-brand-muted font-semibold leading-relaxed mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
