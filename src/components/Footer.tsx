import { PawPrint, Phone, Mail, MapPin, Instagram, Youtube, Award } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t-4 border-brand-orange text-brand-muted py-16 font-sans" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4" id="footer-col-brand">
            <div className="flex items-center space-x-2">
              <div className="bg-brand-orange p-2 rounded-lg text-white">
                <PawPrint className="h-5 w-5" />
              </div>
              <span className="font-black text-lg text-brand-text tracking-wider">BIG PAW CLUB</span>
            </div>
            <p className="text-sm leading-relaxed text-brand-muted font-medium">
              크니까 더 사랑스럽다! 우리 듬직한 중대형견 아이들의 두 번째 편안한 집, 빅포클럽입니다. 안전하고 전문적인 맞춤형 라이프스타일을 제안합니다.
            </p>
            <div className="flex space-x-3 pt-2" id="footer-sns-icons">
              <a href="https://blog.naver.com/bigpawclub" target="_blank" rel="noreferrer" className="bg-[#03C75A]/10 p-2 px-3 rounded-lg text-[#03C75A] hover:bg-[#03C75A] hover:text-white transition-all text-xs font-black tracking-tighter flex items-center gap-1 shadow-sm" id="sns-naver-blog">
                <span className="font-sans text-[11px] font-black leading-none">N</span>
                <span className="text-[10px] font-bold">공식 블로그</span>
              </a>
              <a href="https://www.instagram.com/bigpawclub_/" target="_blank" rel="noreferrer" className="bg-brand-bg p-2.5 rounded-lg text-brand-muted hover:text-brand-orange hover:bg-brand-orange-light transition-all" id="sns-ig">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="bg-brand-bg p-2.5 rounded-lg text-brand-muted hover:text-brand-orange hover:bg-brand-orange-light transition-all" id="sns-yt">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Info Col */}
          <div className="space-y-4" id="footer-col-hours">
            <h3 className="font-sans font-black text-brand-text text-base tracking-wide flex items-center gap-2">
              <Award className="h-4 w-4 text-brand-orange" />
              운영 시간 안내
            </h3>
            <ul className="space-y-2 text-sm text-brand-muted font-bold">
              <li className="flex justify-between">
                <span>평일 (유치원/호텔):</span>
                <span className="text-brand-text font-black">08:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>주말 및 공휴일:</span>
                <span className="text-brand-text font-black">09:00 - 19:00</span>
              </li>
              <li className="flex justify-between">
                <span>호텔링 체크인/아웃:</span>
                <span className="text-brand-text font-black">09:00 - 18:00</span>
              </li>
              <li className="flex justify-between border-t border-brand-orange-light pt-2 mt-2">
                <span>연중무휴 안심 교대 상주</span>
                <span className="text-brand-orange font-black">24 Hours Live</span>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-4" id="footer-col-contact">
            <h3 className="font-sans font-black text-brand-text text-base tracking-wide">고객 연동 및 문의</h3>
            <ul className="space-y-3 text-sm text-brand-muted font-bold">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-brand-text">부산광역시 부산진구 범전동 시민공원로 인근 4층 & 루프탑 (부산시민공원 도보 5분)</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-brand-orange shrink-0" />
                <span className="text-brand-text">051-711-5678 (유선 문의 및 예약)</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-brand-orange shrink-0" />
                <span className="text-brand-text">contact@bigpawclub.com</span>
              </li>
            </ul>
          </div>

          {/* Company Details Col */}
          <div className="space-y-4" id="footer-col-company">
            <h3 className="font-sans font-black text-brand-text text-base tracking-wide">사업자 정보</h3>
            <p className="text-xs leading-relaxed text-brand-muted font-bold">
              상호명: 빅포클럽 (Big Paw Club)<br />
              대표자: 한상현 | 사업자등록번호: 123-45-67890<br />
              동물위탁관리업 등록번호: 제 3150000-037-2026-0012호<br />
              동물훈련업 등록번호: 제 3150000-037-2026-0015호<br />
              동물병원 MOU 네트워크 주치의: 부산동물메디컬센터
            </p>
          </div>
        </div>

        <div className="border-t border-brand-orange-light mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-muted/80 font-semibold" id="footer-copyright-row">
          <p>© 2026 빅포클럽 (Big Paw Club). All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#privacy" className="hover:text-brand-orange transition-colors">개인정보처리방침</a>
            <a href="#terms" className="hover:text-brand-orange transition-colors">이용약관</a>
            <a href="#refund" className="hover:text-brand-orange transition-colors">환불규정</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
