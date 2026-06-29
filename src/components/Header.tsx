import { useState } from "react";
import { Menu, X, PawPrint, Sparkles } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "about", label: "빅포클럽 소개" },
    { id: "programs", label: "프로그램" },
    { id: "admissions", label: "입학 및 이용 안내" },
    { id: "gallery", label: "빅포 갤러리" },
    { id: "booking", label: "상담 및 예약" },
    { id: "ai-center", label: "AI 맞춤 훈련소" },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    // Smooth scroll to top of viewport when switching tabs
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-brand-orange-light text-brand-text shadow-sm" id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer space-x-2" onClick={() => handleNavClick("about")} id="logo-container">
            <div className="bg-brand-orange p-2.5 rounded-full text-white shadow-md">
              <PawPrint className="h-5 w-5" />
            </div>
            <div>
              <span className="font-sans font-black text-xl tracking-tighter text-brand-orange-dark flex items-center gap-1.5">
                BIG PAW CLUB
              </span>
              <p className="font-sans text-[9px] text-brand-muted font-bold tracking-widest uppercase leading-none mt-1">
                중대형견 전문 유치원 · 호텔
              </p>
            </div>
          </div>

          {/* Desktop GNB */}
          <nav className="hidden lg:flex space-x-1" id="desktop-nav">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-full font-sans text-sm font-bold transition-all duration-300 relative ${
                    isActive
                      ? "text-brand-orange"
                      : "text-brand-muted hover:text-brand-text hover:bg-brand-orange-light/30"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-brand-orange rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block" id="desktop-cta">
            <button
              id="header-cta-button"
              onClick={() => handleNavClick("booking")}
              className="bg-brand-orange hover:bg-brand-orange-dark text-white px-6 py-2.5 rounded-full font-sans text-sm font-bold transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 hover:scale-[1.02]"
            >
              <Sparkles className="h-4 w-4" />
              무료 기질평가 예약
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden" id="mobile-menu-toggle">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-brand-orange-light/30 focus:outline-none"
              id="hamburger-button"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t-4 border-brand-orange-light animate-fade-in shadow-lg" id="mobile-menu-drawer">
          <div className="px-2 pt-3 pb-6 space-y-1 sm:px-3">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left block px-4 py-3 rounded-xl font-sans text-base font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-brand-orange text-white"
                      : "text-brand-muted hover:text-brand-text hover:bg-brand-orange-light/30"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 px-4">
              <button
                id="mobile-header-cta"
                onClick={() => handleNavClick("booking")}
                className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white py-3.5 rounded-full font-sans text-base font-bold transition-all duration-200 shadow-md text-center flex items-center justify-center gap-2"
              >
                <Sparkles className="h-5 w-5" />
                무료 기질평가 예약
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
