import React, { useState } from "react";
import { TRAINERS } from "../data";
import { 
  ShieldCheck, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  HeartHandshake, 
  AlertCircle, 
  Stethoscope, 
  CheckCircle,
  Truck,
  Star,
  Quote
} from "lucide-react";

interface AboutSectionProps {
  onNavigateToBooking: () => void;
}

export default function AboutSection({ onNavigateToBooking }: AboutSectionProps) {
  const [activeFacilityIdx, setActiveFacilityIdx] = useState(0);

  const facilities = [
    {
      title: "100평 규모 옥상 하늘 잔디 정원",
      tag: "최우선 시설",
      description: "도심 한복판에서 대형견도 거침없이 전속력으로 우다다 뛰어놀 수 있는 전용 루프탑 정원입니다. 이중 안전 울타리 및 친환경 안심 인조/천연 잔디 시공으로 관절에 전혀 무리가 가지 않도록 설계되었습니다.",
      imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=1200",
      caption: "실제 옥상 잔디밭에서 자유롭게 뛰어노는 아이들의 모습"
    },
    {
      title: "사고 예방 통창 실내 플레이그라운드",
      tag: "안전 실내",
      description: "미끄럼 방지 특수 슬립 방지 탄성 바닥재를 아낌없이 전면 타설하였으며, 높은 통유리창을 통해 일조량을 풍부하게 채워 안락한 기분을 유도합니다. 전문 훈련사가 24시간 동반 상주하여 갈등을 실시간 중재합니다.",
      imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200",
      caption: "쾌적하고 넓은 실내 놀이터에서 훈련사와 함께하는 시간"
    },
    {
      title: "스트레스 ZERO 아늑한 개별 안심 호텔룸",
      tag: "개별 수면",
      description: "집과 같은 아늑함을 구현하기 위해 온도, 습도 자동 제어 시스템 및 백색 소음(클래식 전용 채널) 음향 케어 시스템이 탑재되어 있습니다. 좁은 철장이 아닌, 완전히 독립되고 사방이 마감된 프리미엄 프라이빗 룸입니다.",
      imageUrl: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200",
      caption: "개인 침구와 간접 조명이 조절되는 아늑한 전용 룸"
    }
  ];

  const handleNextFacility = () => {
    setActiveFacilityIdx((prev) => (prev + 1) % facilities.length);
  };

  const handlePrevFacility = () => {
    setActiveFacilityIdx((prev) => (prev - 1 + facilities.length) % facilities.length);
  };

  return (
    <div className="space-y-24 py-10" id="about-section">
      {/* Brand Story (Introduction) */}
      <section className="relative overflow-hidden" id="about-brand-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-brand-orange font-sans font-bold text-sm uppercase tracking-widest bg-brand-orange/10 px-3 py-1.5 rounded-full inline-block">
                Since 2026, Big Paw Club
              </span>
              <h1 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-brand-text leading-tight tracking-tight">
                크니까 더 사랑스럽다!<br className="hidden sm:inline" />{" "}
                우리 듬직한 아이들의 완벽한 <span className="text-brand-orange">두 번째 집</span>
              </h1>
              <p className="text-brand-muted text-lg font-medium leading-relaxed">
                도심 속 오피스 빌딩과 밀집된 아파트 단지 속에서, 에너지가 넘치고 체중이 무겁다는 이유만으로 기존 소형견 위주 유치원에서 제한과 눈치를 받아온 우리 듬직한 중대형견들이 있습니다.
              </p>
              <p className="text-brand-muted text-base leading-relaxed">
                빅포클럽은 이러한 견주님들의 갈증을 정면으로 해결하고자 만들어진 부산 유일의 중대형견 맞춤형 프리미엄 종합 아카데미입니다. <strong className="text-brand-text font-bold">도심 속 독점 100평 규모의 실외 옥상 정원</strong>과 <strong className="text-brand-orange font-bold">부산시민공원 도보 5분 거리</strong>라는 압도적 입지를 활용하여 진행되는 <strong className="text-brand-orange font-bold">매일 부산시민공원 야외 오감 산책 교육</strong>, 그리고 <strong className="text-brand-text font-bold">행동교정 훈련사 항시 상주 시스템</strong>을 통해 아이들에게 눈치 보지 않는 안전한 신체적 활동과 깊은 정서적 교감을 선물합니다.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  id="story-cta-booking"
                  onClick={onNavigateToBooking}
                  className="bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-4 rounded-2xl font-sans text-base font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none text-center shrink-0"
                >
                  기질평가 상담 예약하기
                </button>
                <a
                  href="https://blog.naver.com/bigpawclub"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#03C75A] hover:bg-[#02b34f] text-white px-8 py-4 rounded-2xl font-sans text-base font-bold transition-all shadow-[0_4px_0_0_#029441] active:translate-y-1 active:shadow-none text-center flex items-center justify-center gap-2 shrink-0"
                  id="story-cta-blog"
                >
                  <span className="font-mono font-black text-lg">N</span>
                  <span>네이버 공식 블로그 바로가기</span>
                </a>
                <div className="flex items-center space-x-3 text-brand-muted px-4 py-2 bg-white rounded-2xl border-2 border-brand-orange-light justify-center font-bold shrink-0">
                  <ShieldCheck className="h-5 w-5 text-brand-orange" />
                  <span className="text-sm font-bold">동물위탁관리/훈련업 정식 인가</span>
                </div>
              </div>
            </div>

            {/* Immersive visual banner */}
            <div className="lg:col-span-5 mt-10 lg:mt-0 relative" id="story-visual-card">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/10 via-transparent to-brand-bg rounded-3xl z-10" />
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=600"
                alt="Big Paw Club Outdoor Play"
                className="w-full h-[450px] object-cover rounded-3xl shadow-lg border-4 border-brand-orange-light"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white border-2 border-brand-orange-light p-5 rounded-2xl z-20 shadow-md">
                <div className="flex items-center space-x-3">
                  <div className="bg-brand-orange/10 p-2 rounded-xl text-brand-orange">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-text text-sm">중대형견 전용 맞춤 보험 가입 완료</h4>
                    <p className="text-xs text-brand-muted mt-0.5 font-medium">배상 책임 최대 5억 원 한도 안심 보장제 실시</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Tour Carousel */}
      <section className="bg-white py-16 border-y-4 border-brand-orange-light/50" id="about-facilities">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
              차별화된 1등 프리미엄 시설 안내
            </h2>
            <p className="text-brand-muted text-sm font-bold mt-2">
              오직 아이들의 동선 편의와 심리적 안정, 대형견 체격을 고려하여 시공된 시설 투어입니다.
            </p>
          </div>

          <div className="relative" id="facility-carousel">
            {/* Carousel Item */}
            <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center bg-brand-bg rounded-3xl border-4 border-brand-orange-light overflow-hidden p-6 lg:p-10">
              <div className="lg:col-span-6 relative">
                <img
                  src={facilities[activeFacilityIdx].imageUrl}
                  alt={facilities[activeFacilityIdx].title}
                  className="w-full h-[320px] sm:h-[400px] object-cover rounded-2xl border-2 border-brand-orange-light shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-orange text-white px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase">
                  {facilities[activeFacilityIdx].tag}
                </span>
                <p className="text-xs text-brand-muted mt-2 text-center font-bold italic">
                  * {facilities[activeFacilityIdx].caption}
                </p>
              </div>

              <div className="lg:col-span-6 mt-6 lg:mt-0 flex flex-col justify-between h-full space-y-6 lg:pl-6">
                <div className="space-y-4">
                  <h3 className="font-sans font-black text-xl sm:text-2xl text-brand-text">
                    {facilities[activeFacilityIdx].title}
                  </h3>
                  <p className="text-brand-muted text-base leading-relaxed font-medium">
                    {facilities[activeFacilityIdx].description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t-2 border-brand-orange-light">
                  <span className="text-xs text-brand-muted font-bold">
                    {activeFacilityIdx + 1} / {facilities.length}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={handlePrevFacility}
                      id="facility-prev-btn"
                      className="bg-white text-brand-muted hover:text-brand-orange hover:bg-brand-orange-light/30 p-3 rounded-xl border border-brand-orange-light transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={handleNextFacility}
                      id="facility-next-btn"
                      className="bg-white text-brand-muted hover:text-brand-orange hover:bg-brand-orange-light/30 p-3 rounded-xl border border-brand-orange-light transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-trainers">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest block mb-2">
            Professional Experts
          </span>
          <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
            신뢰할 수 있는 상주 행동 교정 훈련사들
          </h2>
          <p className="text-brand-muted text-sm font-bold mt-2">
            자격 검증이 확실한 분야별 1급 전문가들이 단순 위탁을 넘어 체계적인 카밍 행동 교정 솔루션을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="trainer-cards-grid">
          {TRAINERS.map((trainer, index) => (
            <div
              key={trainer.id}
              id={`trainer-card-${index}`}
              className="bg-white border-2 border-brand-orange-light rounded-3xl overflow-hidden hover:border-brand-orange transition-all duration-300 hover:shadow-md group"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={trainer.imageUrl}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-sans font-black text-lg text-brand-text group-hover:text-brand-orange transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-brand-orange text-xs font-sans font-bold mt-1 uppercase tracking-wider">
                    {trainer.role}
                  </p>
                </div>
                <p className="text-brand-muted text-sm leading-relaxed min-h-[72px] font-medium">
                  {trainer.description}
                </p>
                <div className="border-t-2 border-brand-orange-light pt-3.5 mt-2">
                  <p className="text-[11px] text-brand-orange font-sans font-bold uppercase tracking-wide">
                    주요 전문 분야:
                  </p>
                  <p className="text-brand-text text-xs font-bold mt-1">
                    {trainer.specialty}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Dogs (우리 아이들) Section */}
      <section className="bg-brand-bg py-16 rounded-3xl border-4 border-brand-orange-light p-8 shadow-sm" id="about-our-dogs">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
            Our Happy Family
          </span>
          <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight mt-2">
            빅포클럽의 마스코트, 우리 아이들을 소개합니다!
          </h2>
          <p className="text-brand-muted text-sm font-bold mt-2">
            매일 옥상 정원을 누비며 규칙적이고 올바르게 생활하는 듬직하고 사랑스러운 친구들입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="our-dogs-grid">
          {[
            {
              name: "보리",
              breed: "골든 리트리버",
              age: "3세",
              gender: "남아",
              badge: "유치원 공식 반장",
              badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
              imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=400",
              desc: "온화함의 끝판왕이자 등원 1순위 반장! 어린 중대형견 동생들을 살뜰히 챙기고 이끄는 든든한 수호천사예요.",
            },
            {
              name: "코코",
              breed: "보더 콜리",
              age: "2세",
              gender: "여아",
              badge: "어질리티 마스터",
              badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
              imageUrl: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?q=80&w=400",
              desc: "천재적인 지능과 민첩성 완비! 훈련사님의 눈빛 신호만 봐도 장애물을 척척 넘는 브레인 코코.",
            },
            {
              name: "장군이",
              breed: "알래스칸 말라뮤트",
              age: "4세",
              gender: "남아",
              badge: "솜사탕 애교쟁이",
              badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
              imageUrl: "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?q=80&w=400",
              desc: "35kg의 거구이지만 세상에서 응석받이가 제일 좋은 애교형 대형견! 옥상 바람맞기가 취미예요.",
            },
            {
              name: "하루",
              breed: "사모예드",
              age: "1.5세",
              gender: "여아",
              badge: "미소 가득 천사",
              badgeColor: "bg-pink-100 text-pink-800 border-pink-300",
              imageUrl: "https://images.unsplash.com/photo-1529429617329-84d1e0c08006?q=80&w=400",
              desc: "빅포클럽의 공식 비주얼 퀸! 하얀 털을 휘날리며 언제나 방실방실 웃고 다니는 힐링 요정입니다.",
            },
            {
              name: "단추",
              breed: "올드 잉글리쉬 쉽독",
              age: "3세",
              gender: "남아",
              badge: "사람바라기 막둥이",
              badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
              imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=400",
              desc: "복슬복슬 움직이는 초대형 인형! 친구들과 뛰는 것보다 보호자님 무릎 베고 눕기를 좋아해요.",
            },
          ].map((dog, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-brand-orange-light rounded-3xl overflow-hidden shadow-sm hover:border-brand-orange hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              id={`about-dog-card-${idx}`}
            >
              <div className="h-48 overflow-hidden relative bg-brand-bg">
                <img
                  src={dog.imageUrl}
                  alt={dog.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold border ${dog.badgeColor} shadow-sm z-10`}>
                  {dog.badge}
                </span>
              </div>
              <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-sans font-black text-base text-brand-text group-hover:text-brand-orange transition-colors">
                      {dog.name}
                    </h3>
                    <span className="text-[10px] text-brand-muted font-bold">
                      {dog.breed}
                    </span>
                  </div>
                  <p className="text-[11px] text-brand-orange font-bold font-mono">
                    {dog.age} · {dog.gender}
                  </p>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed font-semibold">
                  {dog.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-reviews">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
            Real Verified Reviews
          </span>
          <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight mt-2">
            실제 보호자들이 증명하는 솔직한 안심 후기
          </h2>
          <p className="text-brand-muted text-sm font-bold mt-2">
            기존 시설의 차별과 눈치에서 벗어나 감동과 자유를 되찾은 선배 대형견 보호자들의 생생한 기록입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="about-reviews-grid">
          {[
            {
              author: "김*우 보호자",
              dog: "하늘이 (골든 리트리버, 28kg)",
              title: "눈치 보지 않는 자유, 꼬리 프로펠러 작동!",
              rating: 5,
              text: "소형견 위주 유치원에서 체급 때문에 퇴교 권고를 받고 큰 상처를 받았었습니다. 마지막 희망으로 찾아온 빅포클럽은 하늘이에게 천국 같은 곳이에요! 100평 루프탑 잔디정원을 전속력으로 우다다 뛰어놀며 스트레스가 제로가 되었습니다. 매일 보내주시는 카카오톡 데일리 리포트도 너무 상세하고 정성스러워서 퇴근길 낙이 되었네요. 대형견 보호자님들 강력 추천합니다!",
              tags: ["옥상잔디최고", "알림장감동", "눈치해방"],
            },
            {
              author: "이*진 보호자",
              dog: "구름이 (사모예드, 24kg)",
              title: "열 많은 사모예드에게 최적의 안심 호텔링",
              rating: 5,
              text: "여름철이나 주말 출장 때마다 구름이를 안심하고 맡길 곳이 없었어요. 빅포클럽은 24시간 상주 훈련사님들이 계시고 수면 룸마다 미세 온도·습도 자동센서가 돌아서 너무 좋았어요. 열 많고 털 풍성한 구름이가 에어컨 풀가동된 쾌적한 전용 독채 룸에서 꿀잠 자고 오더라고요. 낮에 유치원 놀이 스케줄에도 무료 동참해 실외 런을 마음껏 돌려주시니 진짜 만족합니다.",
              tags: ["24시간안심", "스트레스제로", "안심케어"],
            },
            {
              author: "최*현 보호자",
              dog: "레오 (보더콜리, 18kg)",
              title: "보더콜리의 끝없는 체력과 두뇌 훈련 최적지!",
              rating: 5,
              text: "보더콜리의 지능과 활동량을 일반 산책만으로 감당하기 벅찼는데, 빅포클럽 전문 훈련사님들의 체계적인 어질리티 소그룹 놀이와 긍정강화 훈련을 받고 레오가 정서적으로 아주 침착해졌습니다. 산책 시 줄당김도 완벽하게 교정되었고 '기다려', '이리와' 호출 반응 성공률 100%입니다! 단순 보관이 아니라 정말로 올바른 행동을 가르쳐주는 엘리트 아카데미예요.",
              tags: ["긍정훈련최고", "줄당김교정", "어질리티달인"],
            },
          ].map((review, index) => (
            <div
              key={index}
              className="bg-white border-2 border-brand-orange-light rounded-3xl p-6 hover:border-brand-orange transition-all duration-300 hover:shadow-md flex flex-col justify-between space-y-4"
              id={`review-card-${index}`}
            >
              <div className="space-y-3">
                {/* Stars */}
                <div className="flex text-amber-500 gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <h3 className="font-sans font-black text-brand-text text-base leading-snug">
                  "{review.title}"
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-semibold">
                  {review.text}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-brand-orange-light">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-sans font-black text-brand-text text-xs sm:text-sm block">
                      {review.author}
                    </span>
                    <span className="text-[10px] text-brand-orange font-bold font-sans">
                      {review.dog}
                    </span>
                  </div>
                  <Quote className="h-6 w-6 text-brand-orange-light/40" />
                </div>
                <div className="flex flex-wrap gap-1">
                  {review.tags.map((tag, i) => (
                    <span key={i} className="bg-brand-orange-light/10 text-brand-orange border border-brand-orange-light/30 px-2 py-0.5 rounded-md text-[10px] font-bold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safe Emergency Network Diagram */}
      <section className="bg-white py-16 rounded-3xl border-4 border-brand-orange-light/80 p-8 shadow-sm" id="about-mou-hospital">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center space-x-2 text-red-500 bg-red-100 px-3.5 py-1.5 rounded-full w-max font-bold">
                <HeartHandshake className="h-4 w-4" />
                <span className="text-xs font-bold tracking-wide">24H EMERGENCY MEDICAL MOU</span>
              </div>
              <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight leading-tight">
                24시간 긴급 의료<br className="hidden sm:inline" />{" "}
                안심 협약 동물병원 연동
              </h2>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed font-medium">
                빅포클럽은 돌발 상황이나 비상 위급 사항에 한 치의 소홀함도 없도록 차량 5분 거리 내 위치한 <strong className="text-brand-text font-bold">부산동물메디컬센터</strong>와 긴밀한 진료 핫라인 협약을 맺고 있습니다.
              </p>
              <div className="p-4 bg-brand-bg rounded-2xl border-2 border-brand-orange-light space-y-2">
                <h4 className="font-sans font-black text-brand-text text-sm flex items-center gap-1.5">
                  <Stethoscope className="h-4 w-4 text-brand-orange" />
                  부산동물메디컬센터
                </h4>
                <p className="text-xs text-brand-muted font-bold">
                  부산광역시 연제구 거제대로 268 | 365일 24시간 응급센터 및 정밀 대학병원급 진료 협진 연계
                </p>
              </div>
            </div>

            {/* Visual Protocol Diagram */}
            <div className="lg:col-span-7 mt-10 lg:mt-0" id="mou-protocol-diagram">
              <h3 className="text-brand-text text-base font-sans font-bold mb-6 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-500" />
                골든타임 확보를 위한 비상 대처 프로토콜
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
                {/* Step 1 */}
                <div className="bg-white border-2 border-brand-orange-light rounded-2xl p-4 flex flex-col items-center text-center space-y-2 shadow-sm">
                  <div className="bg-red-50 p-2.5 rounded-xl text-red-500">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-brand-orange font-sans uppercase">Step 01</h4>
                  <p className="text-xs font-bold text-brand-text leading-none">이상 징후 감지</p>
                  <p className="text-[10px] text-brand-muted leading-normal font-medium">훈련사가 반려견의 체온, 호흡, 운동 장애 실시간 모니터링</p>
                </div>

                {/* Step 2 */}
                <div className="bg-white border-2 border-brand-orange-light rounded-2xl p-4 flex flex-col items-center text-center space-y-2 shadow-sm">
                  <div className="bg-brand-orange/10 p-2.5 rounded-xl text-brand-orange">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-brand-orange font-sans uppercase">Step 02</h4>
                  <p className="text-xs font-bold text-brand-text leading-none">보호자 즉각 소통</p>
                  <p className="text-[10px] text-brand-muted leading-normal font-medium">상황 발생 직후 보호자에게 유선 전달 및 현장 1차 처치</p>
                </div>

                {/* Step 3 */}
                <div className="bg-white border-2 border-brand-orange-light rounded-2xl p-4 flex flex-col items-center text-center space-y-2 shadow-sm">
                  <div className="bg-orange-50 p-2.5 rounded-xl text-brand-orange">
                    <Truck className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-brand-orange font-sans uppercase">Step 03</h4>
                  <p className="text-xs font-bold text-brand-text leading-none">MOU 병원 이송</p>
                  <p className="text-[10px] text-brand-muted leading-normal font-medium">빅포클럽 상주 전용 안심 차량으로 5분 내 신속 이송</p>
                </div>

                {/* Step 4 */}
                <div className="bg-white border-2 border-brand-orange rounded-2xl p-4 flex flex-col items-center text-center space-y-2 shadow-md">
                  <div className="bg-brand-orange/10 p-2.5 rounded-xl text-brand-orange">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-brand-orange font-sans uppercase">Step 04</h4>
                  <p className="text-xs font-bold text-brand-text leading-none">긴급 진료 및 안심</p>
                  <p className="text-[10px] text-brand-muted leading-normal font-medium">핫라인 채널 가동, 정밀 수술 및 실시간 집중 경과 보고</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map and Directions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-directions">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          {/* Directions Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-brand-orange font-sans font-bold text-xs uppercase tracking-widest bg-brand-orange/10 px-3 py-1.5 rounded-full inline-block">
              Location
            </span>
            <h2 className="font-sans font-black text-2xl sm:text-3xl text-brand-text tracking-tight">
              부산시민공원과 함께하는 빅포클럽 찾아오시는 길
            </h2>
            <p className="text-brand-muted text-sm font-medium leading-relaxed">
              부산시민공원 도보 5분 거리에 위치하여, 넓고 푸른 잔디밭에서 매일 수석 훈련사와 함께하는 대형견 맞춤 야외 오감 산책 교육과 자유로운 신체 훈련을 하기에 가장 이상적인 입지입니다.
            </p>

            <div className="space-y-4 text-sm text-brand-muted font-medium">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="text-brand-text block font-bold">주소</strong>
                  <span>부산광역시 부산진구 범전동 시민공원로 인근 4층 & 100평 독점 야외 루프탑 정원 (부산시민공원 도보 5분)</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <ShieldCheck className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="text-brand-text block font-bold">주차 안내</strong>
                  <span>건물 내 대형견 이동 차량 및 광폭 대형 SUV 주차면 상시 이용 가능 (상담 방문 및 픽업 시 무료 주차 상시 지원)</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4" id="map-links">
              <a
                href="https://map.naver.com/p/entry/place/1243635776?placePath=%252Fhome%253Fentry%253Dplt&searchType=place&lng=129.0565573&lat=35.1617002"
                target="_blank"
                rel="noreferrer"
                className="bg-[#03C75A] hover:bg-[#02A64B] text-white px-5 py-3 rounded-xl text-sm font-bold tracking-tight transition-colors text-center shrink-0 flex items-center justify-center"
              >
                네이버 지도 바로가기
              </a>
              <a
                href="https://map.kakao.com"
                target="_blank"
                rel="noreferrer"
                className="bg-[#FEE500] hover:bg-[#FADA0A] text-[#191919] px-5 py-3 rounded-xl text-sm font-bold tracking-tight transition-colors text-center shrink-0 flex items-center justify-center"
              >
                카카오맵 바로가기
              </a>
            </div>
          </div>

          {/* Styled Mockup Map UI */}
          <div className="lg:col-span-7 mt-10 lg:mt-0" id="styled-mock-map">
            <div className="relative rounded-3xl overflow-hidden border-4 border-brand-orange-light h-96 bg-brand-bg shadow-md">
              {/* Fake Map Grid lines using SVG / CSS */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f97316_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
              
              {/* Stylized custom map graphics */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                {/* Custom Marker Animation */}
                <div className="relative">
                  <div className="absolute -inset-2 bg-brand-orange rounded-full blur-sm opacity-55 animate-pulse" />
                  <div className="bg-brand-orange p-3 rounded-2xl text-white relative z-10 shadow-md">
                    <MapPin className="h-6 w-6" />
                  </div>
                </div>
                <div className="bg-white border-2 border-brand-orange rounded-2xl px-4 py-2.5 mt-3 shadow-md z-20 text-center text-brand-text min-w-[180px]">
                  <p className="text-xs font-black font-sans">빅포클럽 (Big Paw Club)</p>
                  <p className="text-[10px] text-brand-muted mt-0.5 font-bold">4F 및 100평 루프탑</p>
                </div>
              </div>

              {/* Surrounding landmarks */}
              <div className="absolute top-1/4 left-1/4 bg-white border border-brand-orange-light rounded-xl px-3 py-1 text-brand-muted font-bold text-[10px] select-none shadow-sm">
                부산시민공원 잔디광장
              </div>
              <div className="absolute bottom-1/4 right-1/4 bg-white border border-brand-orange-light rounded-xl px-3 py-1 text-brand-muted font-bold text-[10px] select-none shadow-sm">
                부전역 1번 출구 (1호선/동해선)
              </div>
              <div className="absolute top-1/3 right-1/3 bg-white/80 border border-brand-orange-light rounded-xl px-3 py-1 text-brand-muted font-bold text-[10px] select-none shadow-sm">
                부산동물메디컬센터 (MOU 병원)
              </div>

              {/* Compass widget */}
              <div className="absolute bottom-4 left-4 bg-white border border-brand-orange-light px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-brand-muted select-none font-bold shadow-sm">
                <span className="font-mono text-[9px] font-bold text-brand-orange">N</span>
                <span>부산시민공원 도보 5분 거리</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
