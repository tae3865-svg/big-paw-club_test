import React, { useState } from "react";
import { Booking } from "../types";
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Dog, 
  ShieldCheck, 
  AlertCircle,
  Activity,
  UserCheck
} from "lucide-react";

export default function BookingSection() {
  // Booking Form State
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [dogName, setDogName] = useState("");
  const [dogBreed, setDogBreed] = useState("");
  const [dogAge, setDogAge] = useState("");
  const [dogGender, setDogGender] = useState<"male" | "female">("male");
  const [isNeutered, setIsNeutered] = useState(true);
  const [dogWeight, setDogWeight] = useState("");
  const [serviceType, setServiceType] = useState<"kindergarten" | "hotel" | "counseling">("kindergarten");
  const [notes, setNotes] = useState("");

  // Custom Calendar State
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonthIdx = today.getMonth(); // 0-indexed (June = 5, etc.)

  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  // Success Confirmation State
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  // Month names
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

  // Custom Calendar calculation (for June 2026/July 2026)
  // Let's generate days for current month
  const firstDayOfMonth = new Date(currentYear, currentMonthIdx, 1).getDay(); // 0 = Sun, etc.
  const daysInMonth = new Date(currentYear, currentMonthIdx + 1, 0).getDate();
  
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const timeSlots = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

  const handleDaySelect = (day: number) => {
    // Prevent selecting past days
    const selectedDate = new Date(currentYear, currentMonthIdx, day);
    const comparisonToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (selectedDate < comparisonToday) return;
    
    setSelectedDay(day);
    setSelectedTimeSlot(null); // Reset time slot when day changes
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Validations
    if (!guardianName.trim()) return setFormError("보호자 성함을 입력해주세요.");
    if (!guardianPhone.trim()) return setFormError("보호자 연락처를 입력해주세요.");
    if (!dogName.trim()) return setFormError("반려견 이름을 입력해주세요.");
    if (!dogBreed.trim()) return setFormError("반려견 견종을 입력해주세요.");
    if (!dogWeight || Number(dogWeight) <= 0) return setFormError("반려견 몸무게(Kg)를 정확하게 입력해주세요 (필수).");
    if (!selectedDay) return setFormError("방문 일정을 캘린더에서 선택해주세요.");
    if (!selectedTimeSlot) return setFormError("방문 타임슬롯을 선택해주세요.");

    const formattedDate = `${currentYear}-${String(currentMonthIdx + 1).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`;

    const payload = {
      guardianName,
      guardianPhone,
      dogName,
      dogBreed,
      dogAge: Number(dogAge) || 0,
      dogGender,
      isNeutered,
      dogWeight: Number(dogWeight),
      serviceType,
      bookingDate: formattedDate,
      bookingTime: selectedTimeSlot,
      notes,
    };

    try {
      setLoading(true);
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "예약 접수 중 서버 에러가 발생했습니다.");
      }

      const result = await res.json();
      if (result.success) {
        setConfirmedBooking(result.booking);
      }
    } catch (err: any) {
      setFormError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Reset booking form for a new booking
  const handleReset = () => {
    setConfirmedBooking(null);
    setGuardianName("");
    setGuardianPhone("");
    setDogName("");
    setDogBreed("");
    setDogAge("");
    setDogWeight("");
    setSelectedDay(null);
    setSelectedTimeSlot(null);
    setNotes("");
  };

  return (
    <div className="max-w-4xl mx-auto py-10" id="booking-section-view">
      {/* SUCCESS CONFIRMATION VIEW */}
      {confirmedBooking ? (
        <div className="bg-white border-4 border-brand-orange rounded-3xl p-8 text-center space-y-6 shadow-md animate-scale-up" id="booking-success-view">
          <div className="bg-brand-orange/10 p-4 rounded-full text-brand-orange w-max mx-auto shadow-sm">
            <ShieldCheck className="h-12 w-12" />
          </div>
          
          <div className="space-y-2">
            <h1 className="font-sans font-black text-2xl sm:text-3xl text-brand-text">무료 기질평가 및 상담 접수 완료!</h1>
            <p className="text-brand-muted text-sm font-bold">보호자님의 예약 신청서가 빅포클럽 수석 훈련사 배정 팀에 성공적으로 접수되었습니다.</p>
          </div>

          {/* Ticket styling card */}
          <div className="bg-brand-bg border-2 border-brand-orange-light rounded-2xl p-6 text-left max-w-lg mx-auto space-y-4 shadow-sm">
            <div className="flex justify-between items-center border-b border-brand-orange-light/80 pb-3 text-xs uppercase tracking-wider font-mono text-brand-muted font-bold">
              <span>Booking Ticket No: {confirmedBooking.id}</span>
              <span className="text-brand-orange font-bold">Pending Approval</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm text-brand-text">
              <div>
                <span className="text-xs text-brand-muted font-bold block">선택한 서비스</span>
                <strong className="text-brand-text font-black">
                  {confirmedBooking.serviceType === "kindergarten" 
                    ? "유치원 입학 기질평가" 
                    : confirmedBooking.serviceType === "hotel" 
                    ? "안심 호텔링 신청" 
                    : "행동 교정 1:1 상담"}
                </strong>
              </div>
              <div>
                <span className="text-xs text-brand-muted font-bold block">방문 예정 일시</span>
                <strong className="text-brand-orange font-black">{confirmedBooking.bookingDate} {confirmedBooking.bookingTime}</strong>
              </div>
              <div>
                <span className="text-xs text-brand-muted font-bold block">보호자 정보</span>
                <strong className="text-brand-text font-black">{confirmedBooking.guardianName} ({confirmedBooking.guardianPhone})</strong>
              </div>
              <div>
                <span className="text-xs text-brand-muted font-bold block">반려견 정보</span>
                <strong className="text-brand-text font-black">
                  {confirmedBooking.dogName} ({confirmedBooking.dogBreed}, {confirmedBooking.dogWeight}kg)
                </strong>
              </div>
            </div>

            <div className="pt-3 border-t border-brand-orange-light/80 text-xs text-brand-muted font-semibold flex items-start gap-2 leading-relaxed">
              <AlertCircle className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
              <span>
                <strong>안내사항</strong>: 기질 평가 당일, 반려견의 흥분도를 관찰하기 위해 평소 착용하던 하네스/리드줄과 아이가 가장 좋아하는 최애 간식 한 줌을 미리 지참하여 약 10분 전까지 빅포클럽 4층 로비로 내방해 주시기 바랍니다.
              </span>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleReset}
              id="booking-done-btn"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-3.5 rounded-2xl font-sans text-base font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none"
            >
              새로운 예약 접수하기
            </button>
          </div>
        </div>
      ) : (
        /* ACTIVE BOOKING FORM */
        <div className="space-y-10" id="active-booking-flow">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3 py-1.5 rounded-full inline-block">
              Online Assessment Form
            </span>
            <h1 className="font-sans font-black text-3xl text-brand-text tracking-tight">상담 및 무료 기질평가 예약</h1>
            <p className="text-brand-muted text-sm font-bold">
              방문 일자와 시간대를 선택하고 반려견의 세부 정보를 남겨주시면 담당 전문가가 개별 유선 브리핑을 준비합니다.
            </p>
          </div>

          {formError && (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl flex items-center gap-3 text-sm text-rose-800 font-bold animate-fade-in" id="booking-error-banner">
              <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10 text-sm font-sans text-brand-muted" id="booking-main-form">
            
            {/* Step Row 1: Calendar and Time Slot Selector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="scheduler-widget-row">
              {/* Custom Calendar Card */}
              <div className="bg-white border-2 border-brand-orange-light rounded-3xl p-6 space-y-4 shadow-sm" id="custom-calendar-card">
                <div className="flex items-center justify-between border-b border-brand-orange-light pb-3">
                  <h3 className="text-sm font-black text-brand-text flex items-center gap-2">
                    <Calendar className="h-4.5 w-4.5 text-brand-orange" />
                    1. 방문 희망 일자 선택
                  </h3>
                  <span className="font-sans font-black text-brand-orange text-sm">
                    {currentYear}년 {monthNames[currentMonthIdx]}
                  </span>
                </div>

                {/* Day grid */}
                <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
                  {/* Day labels */}
                  {["일", "월", "화", "수", "목", "금", "토"].map((dayName, idx) => (
                    <div key={idx} className={`py-1 font-bold ${idx === 0 ? "text-rose-600" : idx === 6 ? "text-blue-600" : "text-brand-muted"}`}>
                      {dayName}
                    </div>
                  ))}

                  {/* Date blocks */}
                  {calendarDays.map((day, idx) => {
                    if (day === null) return <div key={idx} />;
                    
                    const isSelected = selectedDay === day;
                    const dateObj = new Date(currentYear, currentMonthIdx, day);
                    const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                    
                    return (
                      <button
                        key={idx}
                        type="button"
                        id={`calendar-day-${day}`}
                        disabled={isPast}
                        onClick={() => handleDaySelect(day)}
                        className={`py-2.5 rounded-xl font-bold font-mono transition-all text-center focus:outline-none ${
                          isPast 
                            ? "text-gray-300 cursor-not-allowed bg-transparent" 
                            : isSelected 
                            ? "bg-brand-orange text-white scale-[1.05] shadow-md shadow-brand-orange/20" 
                            : "bg-brand-bg text-brand-text hover:border-brand-orange/40 hover:bg-brand-orange-light/20 border-2 border-brand-orange-light/40 font-bold"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
                <div className="text-[11px] text-brand-muted italic font-bold">
                  * 과거의 날짜는 비활성화 처리되어 선택이 불가합니다.
                </div>
              </div>

              {/* Time Slot Selector Card */}
              <div className="bg-white border-2 border-brand-orange-light rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-sm" id="time-slot-card">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-brand-orange-light pb-3">
                    <h3 className="text-sm font-black text-brand-text flex items-center gap-2">
                      <Clock className="h-4.5 w-4.5 text-brand-orange" />
                      2. 타임 슬롯 선택 (예약 가능한 시간)
                    </h3>
                  </div>

                  {!selectedDay ? (
                    <div className="text-center py-10 text-brand-muted font-bold">
                      위 캘린더에서 <strong className="text-brand-text">방문 희망 날짜</strong>를 먼저 클릭해 주세요.
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2.5 pt-2" id="time-slots-grid">
                      {timeSlots.map((slot) => {
                        const isSelected = selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            id={`time-slot-${slot.replace(":", "")}`}
                            onClick={() => setSelectedTimeSlot(slot)}
                            className={`py-3 rounded-xl font-bold font-mono text-center transition-all text-xs focus:outline-none ${
                              isSelected
                                ? "bg-brand-orange text-white scale-[1.02]"
                                : "bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text hover:text-brand-orange hover:border-brand-orange font-bold"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {selectedDay && selectedTimeSlot && (
                  <div className="bg-brand-orange-light/30 border border-brand-orange-light p-3.5 rounded-2xl flex items-center gap-3 text-xs text-brand-muted font-semibold animate-slide-up">
                    <Clock className="h-5 w-5 text-brand-orange shrink-0" />
                    <div>
                      <span>선택 일시: </span>
                      <strong className="text-brand-text font-black">
                        {currentYear}년 {currentMonthIdx + 1}월 {selectedDay}일 {selectedTimeSlot}
                      </strong>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step Row 2: Guardian & Dog detailed inputs */}
            <div className="bg-white border-2 border-brand-orange-light rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm" id="form-details-card">
              <h3 className="text-sm font-black text-brand-text flex items-center gap-2 border-b border-brand-orange-light pb-3">
                <UserCheck className="h-4.5 w-4.5 text-brand-orange" />
                3. 예약 세부 신청 정보 입력
              </h3>

              {/* Grid 1: Guardian */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="guardian-info-section">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-brand-orange" />
                    보호자 성함 *
                  </label>
                  <input
                    type="text"
                    required
                    id="guardian-name-input"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder="성함을 입력하세요"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-brand-orange" />
                    보호자 연락처 (휴대폰 번호) *
                  </label>
                  <input
                    type="tel"
                    required
                    id="guardian-phone-input"
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    placeholder="예: 010-1234-5678"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                </div>
              </div>

              {/* Grid 2: Dog details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 border-t border-brand-orange-light/50" id="dog-info-section">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase flex items-center gap-1.5">
                    <Dog className="h-3.5 w-3.5 text-brand-orange" />
                    반려견 이름 *
                  </label>
                  <input
                    type="text"
                    required
                    id="dog-name-input"
                    value={dogName}
                    onChange={(e) => setDogName(e.target.value)}
                    placeholder="반려견 이름"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">견종 *</label>
                  <input
                    type="text"
                    required
                    id="dog-breed-input"
                    value={dogBreed}
                    onChange={(e) => setDogBreed(e.target.value)}
                    placeholder="예: 믹스, 골든 리트리버, 비숑"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">몸무게 (Kg) * 필수</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    id="dog-weight-input"
                    value={dogWeight}
                    onChange={(e) => setDogWeight(e.target.value)}
                    placeholder="숫자만 입력 (예: 12.5)"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                </div>
              </div>

              {/* Row: Age, Gender, Neutering */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 border-t border-brand-orange-light/50" id="dog-status-section">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">나이 (살)</label>
                  <input
                    type="number"
                    id="dog-age-input"
                    value={dogAge}
                    onChange={(e) => setDogAge(e.target.value)}
                    placeholder="예: 2"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">성별</label>
                  <div className="flex bg-brand-bg border-2 border-brand-orange-light/50 p-1 rounded-xl">
                    <button
                      type="button"
                      id="gender-male-btn"
                      onClick={() => setDogGender("male")}
                      className={`flex-1 py-2 rounded-lg font-bold text-xs transition-all ${
                        dogGender === "male"
                          ? "bg-brand-orange text-white"
                          : "text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      남아 (Male)
                    </button>
                    <button
                      type="button"
                      id="gender-female-btn"
                      onClick={() => setDogGender("female")}
                      className={`flex-1 py-2 rounded-lg font-bold text-xs transition-all ${
                        dogGender === "female"
                          ? "bg-brand-orange text-white"
                          : "text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      여아 (Female)
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">중성화 여부</label>
                  <div className="flex bg-brand-bg border-2 border-brand-orange-light/50 p-1 rounded-xl">
                    <button
                      type="button"
                      id="neutered-yes-btn"
                      onClick={() => setIsNeutered(true)}
                      className={`flex-1 py-2 rounded-lg font-bold text-xs transition-all ${
                        isNeutered
                          ? "bg-brand-orange text-white"
                          : "text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      중성화 완료 (Y)
                    </button>
                    <button
                      type="button"
                      id="neutered-no-btn"
                      onClick={() => setIsNeutered(false)}
                      className={`flex-1 py-2 rounded-lg font-bold text-xs transition-all ${
                        !isNeutered
                          ? "bg-brand-orange text-white"
                          : "text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      미완료 (N)
                    </button>
                  </div>
                </div>
              </div>

              {/* Service selection selector */}
              <div className="space-y-2 pt-2 border-t border-brand-orange-light/50">
                <label className="block text-xs font-black text-brand-text uppercase">신청 예약 분류 *</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id="service-type-grid">
                  <button
                    type="button"
                    id="service-kindergarten-btn"
                    onClick={() => setServiceType("kindergarten")}
                    className={`p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
                      serviceType === "kindergarten"
                        ? "bg-brand-orange/10 border-brand-orange text-brand-text"
                        : "bg-brand-bg border-brand-orange-light/50 text-brand-muted hover:border-brand-orange/50"
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${serviceType === "kindergarten" ? "bg-brand-orange text-white" : "bg-brand-orange-light text-brand-orange"}`}>
                      <Activity className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs">유치원 입학 기질평가</h4>
                      <p className="text-[10px] text-brand-muted font-bold mt-0.5">상담 + 훈련사 1:1 기질 분석</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="service-hotel-btn"
                    onClick={() => setServiceType("hotel")}
                    className={`p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
                      serviceType === "hotel"
                        ? "bg-brand-orange/10 border-brand-orange text-brand-text"
                        : "bg-brand-bg border-brand-orange-light/50 text-brand-muted hover:border-brand-orange/50"
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${serviceType === "hotel" ? "bg-brand-orange text-white" : "bg-brand-orange-light text-brand-orange"}`}>
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs">안심 호텔링 신청</h4>
                      <p className="text-[10px] text-brand-muted font-bold mt-0.5">쾌적한 독채형 1박 수면</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    id="service-counseling-btn"
                    onClick={() => setServiceType("counseling")}
                    className={`p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
                      serviceType === "counseling"
                        ? "bg-brand-orange/10 border-brand-orange text-brand-text"
                        : "bg-brand-bg border-brand-orange-light/50 text-brand-muted hover:border-brand-orange/50"
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${serviceType === "counseling" ? "bg-brand-orange text-white" : "bg-brand-orange-light text-brand-orange"}`}>
                      <User className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs">행동 교정 1:1 상담</h4>
                      <p className="text-[10px] text-brand-muted font-bold mt-0.5">대견 사회화 & 클리커 집중 교육</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Special notes & concerns */}
              <div className="space-y-1.5 pt-2 border-t border-brand-orange-light/50">
                <label className="block text-xs font-black text-brand-text uppercase">특이사항 및 훈련 고민 (선택)</label>
                <textarea
                  id="dog-notes-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="예: 낯선 수컷 강아지를 보면 크게 짖어요 / 이전에 다른 유치원 입학을 거절당한 상처가 있습니다 / 사료 알러지가 있어요"
                  rows={4}
                  className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium resize-none text-xs sm:text-sm"
                />
              </div>

            </div>

            {/* Submission Button */}
            <div className="text-center pt-2">
              <button
                type="submit"
                id="booking-submit-btn"
                disabled={loading}
                className="bg-brand-orange hover:bg-brand-orange-dark disabled:bg-gray-300 text-white px-12 py-4 rounded-2xl font-sans text-base font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none hover:scale-[1.01]"
              >
                {loading ? "예약 처리 중..." : "상담 및 기질평가 예약 신청 완료하기"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
