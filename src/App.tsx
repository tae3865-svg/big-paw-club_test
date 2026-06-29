import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProgramsSection from "./components/ProgramsSection";
import AdmissionsSection from "./components/AdmissionsSection";
import GallerySection from "./components/GallerySection";
import BookingSection from "./components/BookingSection";
import AiToolsSection from "./components/AiToolsSection";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState("about");

  const renderActiveSection = () => {
    switch (activeTab) {
      case "about":
        return (
          <div className="space-y-16">
            <Hero 
              onNavigateToBooking={() => setActiveTab("booking")} 
              onNavigateToAiCenter={() => setActiveTab("ai-center")} 
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AboutSection onNavigateToBooking={() => setActiveTab("booking")} />
            </div>
          </div>
        );
      case "programs":
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <ProgramsSection />
          </div>
        );
      case "admissions":
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <AdmissionsSection onNavigateToBooking={() => setActiveTab("booking")} />
          </div>
        );
      case "gallery":
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <GallerySection />
          </div>
        );
      case "booking":
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <BookingSection />
          </div>
        );
      case "ai-center":
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <AiToolsSection />
          </div>
        );
      default:
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
            Page Not Found
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col justify-between selection:bg-brand-orange-light selection:text-brand-text" id="bigpaw-app-root">
      {/* Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {renderActiveSection()}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
