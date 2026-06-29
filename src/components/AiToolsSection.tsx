import React, { useState } from "react";
import { 
  Sparkles, 
  Upload, 
  Dog, 
  Brain, 
  Camera, 
  Download, 
  Palette, 
  CheckCircle, 
  AlertCircle,
  Dna,
  Heart
} from "lucide-react";

export default function AiToolsSection() {
  // Tool Toggling: "analyze" or "generate"
  const [activeSubTab, setActiveSubTab] = useState<"analyze" | "generate">("analyze");

  // 1. Image Analyzer State
  const [analyzerFileBase64, setAnalyzerFileBase64] = useState("");
  const [analyzerFileMime, setAnalyzerFileMime] = useState("");
  const [analyzerPreviewUrl, setAnalyzerPreviewUrl] = useState("");
  const [analysisResult, setAnalysisResult] = useState("");
  const [analyzerLoading, setAnalyzerLoading] = useState(false);
  const [analyzerError, setAnalyzerError] = useState("");

  // 2. Image Generator State
  const [dogName, setDogName] = useState("");
  const [dogBreedPrompt, setDogBreedPrompt] = useState("");
  const [badgeStyle, setBadgeStyle] = useState("cartoon");
  const [generatedImageUrl, setGeneratedImageUrl] = useState("");
  const [generatorLoading, setGeneratorLoading] = useState(false);
  const [generatorError, setGeneratorError] = useState("");

  // Handler for Image Analyzer upload
  const handleAnalyzerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAnalyzerPreviewUrl(URL.createObjectURL(file));
      setAnalyzerFileMime(file.type);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setAnalyzerFileBase64((reader.result as string).split(",")[1]); // extract base64 only
      };
      reader.readAsDataURL(file);
      setAnalysisResult(""); // clear previous
      setAnalyzerError("");
    }
  };

  // Submit image to Express backend for Gemini 3.1 Pro pro analysis
  const runAnalyzer = async () => {
    if (!analyzerFileBase64) {
      setAnalyzerError("먼저 반려견 사진을 등록해 주세요.");
      return;
    }

    try {
      setAnalyzerLoading(true);
      setAnalyzerError("");
      setAnalysisResult("");

      const res = await fetch("/api/analyze-dog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          base64Image: analyzerFileBase64,
          mimeType: analyzerFileMime,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "분석을 처리하는 과정 중 실패하였습니다.");
      }

      const data = await res.json();
      setAnalysisResult(data.result);
    } catch (err: any) {
      setAnalyzerError(err.message);
    } finally {
      setAnalyzerLoading(false);
    }
  };

  // Submit prompt to Express backend for Gemini 2.5 Flash Image generator
  const runGenerator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dogName.trim()) {
      setGeneratorError("명찰에 새길 반려견 이름을 입력해 주세요.");
      return;
    }

    try {
      setGeneratorLoading(true);
      setGeneratorError("");
      setGeneratedImageUrl("");

      const prompt = `${dogBreedPrompt || "A happy puppy"} playing with toys`;

      const res = await fetch("/api/generate-tag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt,
          dogName: dogName,
          style: badgeStyle,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "이미지를 생성하는 도중 실패하였습니다.");
      }

      const data = await res.json();
      setGeneratedImageUrl(data.imageUrl);
    } catch (err: any) {
      setGeneratorError(err.message);
    } finally {
      setGeneratorLoading(false);
    }
  };

  const selectPresetPrompt = (preset: string) => {
    setDogBreedPrompt(preset);
  };

  return (
    <div className="space-y-12 py-10" id="ai-center-view">
      {/* Intro */}
      <section className="text-center max-w-2xl mx-auto space-y-3" id="ai-center-intro">
        <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
          Big Paw Smart AI Diagnostic Lounge
        </span>
        <h1 className="font-sans font-black text-3xl text-brand-text tracking-tight flex items-center justify-center gap-2">
          <Brain className="h-8 w-8 text-brand-orange animate-pulse" />
          빅포클럽 스마트 AI 맞춤 센터
        </h1>
        <p className="text-brand-muted text-sm font-bold">
          Gemini 3.1 Pro 및 Flash 이미지 기반의 고급 AI 솔루션을 활용하여 반려견의 카밍 상태를 선진 분석하고, 귀여운 등원 명찰을 무료 생성할 수 있습니다.
        </p>
      </section>

      {/* Sub tabs selector */}
      <section className="flex justify-center" id="ai-tabs-selector">
        <div className="bg-white p-1.5 rounded-2xl border-2 border-brand-orange-light flex w-full max-w-md shadow-sm">
          <button
            id="tab-btn-analyze"
            onClick={() => setActiveSubTab("analyze")}
            className={`flex-1 py-3 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeSubTab === "analyze"
                ? "bg-brand-orange text-white shadow-sm"
                : "text-brand-muted hover:text-brand-text hover:bg-brand-orange-light/20"
            }`}
          >
            <Camera className="h-4.5 w-4.5" />
            AI 반려견 기질 분석기
          </button>
          
          <button
            id="tab-btn-generate"
            onClick={() => setActiveSubTab("generate")}
            className={`flex-1 py-3 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeSubTab === "generate"
                ? "bg-brand-orange text-white shadow-sm"
                : "text-brand-muted hover:text-brand-text hover:bg-brand-orange-light/20"
            }`}
          >
            <Palette className="h-4.5 w-4.5" />
            AI 명예 졸업명찰 생성기
          </button>
        </div>
      </section>

      {/* VIEW 1: AI IMAGE ANALYZER (Gemini Pro) */}
      {activeSubTab === "analyze" && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="analyzer-playground">
          {/* Upload panel */}
          <div className="lg:col-span-5 bg-white border-2 border-brand-orange-light p-6 rounded-3xl space-y-6 shadow-sm" id="analyzer-upload-panel">
            <h3 className="font-sans font-black text-base text-brand-text flex items-center gap-2">
              <Upload className="h-5 w-5 text-brand-orange" />
              단계 1: 반려견 사진 업로드
            </h3>
            
            <div className="border-2 border-dashed border-brand-orange-light hover:border-brand-orange rounded-2xl p-6 text-center relative cursor-pointer transition-colors bg-brand-bg">
              <input
                type="file"
                id="analyzer-file-input"
                accept="image/*"
                onChange={handleAnalyzerFileChange}
                className="hidden"
              />
              <label htmlFor="analyzer-file-input" className="cursor-pointer space-y-3 block">
                {analyzerPreviewUrl ? (
                  <img
                    src={analyzerPreviewUrl}
                    alt="Upload preview"
                    className="w-full h-48 object-cover rounded-xl border-2 border-brand-orange-light"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="py-8 space-y-2">
                    <Camera className="h-10 w-10 text-brand-orange mx-auto" />
                    <p className="text-xs text-brand-text font-black">반려견 전신 또는 정면 사진 업로드</p>
                    <p className="text-[10px] text-brand-muted font-bold">스탠딩 자세, 표정이 보일수록 정확합니다.</p>
                  </div>
                )}
              </label>
            </div>

            {analyzerError && (
              <p className="text-xs text-[#E24A4A] flex items-center gap-1.5 font-bold">
                <AlertCircle className="h-4 w-4" />
                {analyzerError}
              </p>
            )}

            <button
              onClick={runAnalyzer}
              id="run-analyzer-btn"
              disabled={analyzerLoading || !analyzerFileBase64}
              className="w-full bg-brand-orange hover:bg-brand-orange-dark disabled:bg-gray-400 text-white py-4 rounded-xl font-sans text-sm font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <Sparkles className="h-4.5 w-4.5" />
              {analyzerLoading ? "AI 훈련사가 정밀 분석 중..." : "행동 상태 및 기질 정밀 진단하기"}
            </button>
          </div>

          {/* Diagnosis output panel */}
          <div className="lg:col-span-7 bg-white border-2 border-brand-orange-light p-6 sm:p-8 rounded-3xl min-h-[420px] flex flex-col justify-between space-y-6 shadow-sm" id="analyzer-result-panel">
            <div className="space-y-4">
              <h3 className="font-sans font-black text-base text-brand-text flex items-center gap-2 border-b border-brand-orange-light pb-3">
                <Dna className="h-5 w-5 text-brand-orange" />
                단계 2: AI 수석 훈련사 정밀 행동 기질 분석 보고서
              </h3>

              {analyzerLoading ? (
                <div className="space-y-4 py-16 text-center">
                  <div className="relative w-12 h-12 mx-auto">
                    <div className="absolute inset-0 border-4 border-brand-orange/20 rounded-full" />
                    <div className="absolute inset-0 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
                  </div>
                  <p className="text-sm text-brand-orange font-black">반려견의 시각 데이터(견종, 자세, 꼬리각도, 표정)를 로딩하는 중...</p>
                  <p className="text-[10px] text-brand-muted font-bold">Gemini 3.1 Pro의 비전 모델이 훈련사 프롬프트를 바탕으로 기질 지표를 연산합니다.</p>
                </div>
              ) : analysisResult ? (
                <div className="prose text-brand-text max-w-none text-xs sm:text-sm leading-relaxed space-y-4 font-sans" id="analyzer-markdown-output">
                  {analysisResult.split("\n").map((line, idx) => {
                    // Simple Markdown Parsing for Rendering
                    if (line.startsWith("###") || line.startsWith("##")) {
                      return <h4 key={idx} className="font-black text-brand-text text-sm sm:text-base mt-4 text-brand-orange">{line.replace(/[#*]/g, "").trim()}</h4>;
                    } else if (line.startsWith("-") || line.startsWith("*")) {
                      return (
                        <li key={idx} className="list-disc ml-4 text-brand-text mt-1 font-bold">
                          {line.replace(/^[-*]\s*/, "").replace(/\*\*/g, "").trim()}
                        </li>
                      );
                    } else if (line.trim().length > 0) {
                      return <p key={idx} className="mt-1.5 text-brand-text font-medium">{line.replace(/\*\*/g, "").trim()}</p>;
                    }
                    return null;
                  })}
                </div>
              ) : (
                <div className="text-center py-24 text-brand-muted space-y-2">
                  <Dog className="h-10 w-10 text-brand-orange-light mx-auto" />
                  <p className="font-black text-sm text-brand-text">진단 결과 대기 중</p>
                  <p className="text-xs font-bold">왼쪽 패널에 사랑스러운 반려견 사진을 등록하고 진단 버튼을 눌러주세요.</p>
                </div>
              )}
            </div>

            {analysisResult && (
              <div className="bg-brand-orange-light/10 p-4 border border-brand-orange-light/50 rounded-2xl flex items-start gap-2 text-xs text-brand-muted font-semibold">
                <AlertCircle className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  <strong>참고사항</strong>: 스마트 AI 기질 분석 보고서는 시각 정보를 기초로 행동교정 프롬프트 데이터셋을 인지하여 산출한 참고 결과입니다. 정확한 공식 평가는 현장에 내방하셔서 실대면 기질 평가를 거쳐 확정됩니다.
                </span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* VIEW 2: AI GRADUATION STICKER GENERATOR (Gemini Image Generation) */}
      {activeSubTab === "generate" && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="generator-playground">
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white border-2 border-brand-orange-light p-6 rounded-3xl shadow-sm" id="generator-controls-panel">
            <form onSubmit={runGenerator} className="space-y-5">
              <h3 className="font-sans font-black text-base text-brand-text flex items-center gap-2 border-b border-brand-orange-light pb-3 mb-2">
                <Palette className="h-5 w-5 text-brand-orange" />
                명찰 디자인 세부 설정
              </h3>

              {/* Dog Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-brand-text uppercase">명찰에 인쇄할 강아지 이름 *</label>
                <input
                  type="text"
                  required
                  id="generator-dog-name"
                  value={dogName}
                  onChange={(e) => setDogName(e.target.value)}
                  placeholder="예: 초코, 보리, 하리"
                  className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                />
              </div>

              {/* Style options */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-brand-text uppercase">예술적 디자인 스타일</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setBadgeStyle("cartoon")}
                    className={`py-2.5 rounded-xl font-bold text-xs transition-all ${
                      badgeStyle === "cartoon"
                        ? "bg-brand-orange text-white shadow-sm"
                        : "bg-brand-bg text-brand-muted border border-brand-orange-light hover:border-brand-orange hover:bg-white"
                    }`}
                  >
                    3D 카툰 입체
                  </button>
                  <button
                    type="button"
                    onClick={() => setBadgeStyle("watercolor")}
                    className={`py-2.5 rounded-xl font-bold text-xs transition-all ${
                      badgeStyle === "watercolor"
                        ? "bg-brand-orange text-white shadow-sm"
                        : "bg-brand-bg text-brand-muted border border-brand-orange-light hover:border-brand-orange hover:bg-white"
                    }`}
                  >
                    부드러운 수채화
                  </button>
                  <button
                    type="button"
                    onClick={() => setBadgeStyle("studio")}
                    className={`py-2.5 rounded-xl font-bold text-xs transition-all ${
                      badgeStyle === "studio"
                        ? "bg-brand-orange text-white shadow-sm"
                        : "bg-brand-bg text-brand-muted border border-brand-orange-light hover:border-brand-orange hover:bg-white"
                    }`}
                  >
                    스튜디오 인물화
                  </button>
                </div>
              </div>

              {/* Subject Description Prompt */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-brand-text uppercase">강아지 모습 및 행동 묘사 (영어 추천)</label>
                <input
                  type="text"
                  value={dogBreedPrompt}
                  onChange={(e) => setDogBreedPrompt(e.target.value)}
                  placeholder="예: a fluffy bichon frise smiling"
                  className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-3 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                />
              </div>

              {/* Quick Preset buttons */}
              <div className="space-y-1.5">
                <p className="text-[10px] text-brand-muted font-bold">원하는 견종의 빠른 영어 묘사 프리셋 버튼 클릭:</p>
                <div className="flex flex-wrap gap-1.5" id="preset-prompts-grid">
                  <button type="button" onClick={() => selectPresetPrompt("a majestic golden retriever wearing student glasses")} className="text-[9px] bg-brand-bg text-brand-text px-2 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                    안경 쓴 리트리버
                  </button>
                  <button type="button" onClick={() => selectPresetPrompt("a fluffy white bichon wearing a yellow kindergarten bow")} className="text-[9px] bg-brand-bg text-brand-text px-2 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                    노란 리본 단 비숑
                  </button>
                  <button type="button" onClick={() => selectPresetPrompt("a smart athletic border collie running happily")} className="text-[9px] bg-brand-bg text-brand-text px-2 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                    신나는 보더콜리
                  </button>
                  <button type="button" onClick={() => selectPresetPrompt("a cute welsh corgi wearing a small royal gold crown")} className="text-[9px] bg-brand-bg text-brand-text px-2 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                    왕관 쓴 웰시코기
                  </button>
                </div>
              </div>

              {generatorError && (
                <p className="text-xs text-[#E24A4A] flex items-center gap-1.5 font-bold">
                  <AlertCircle className="h-4 w-4" />
                  {generatorError}
                </p>
              )}

              <button
                type="submit"
                id="run-generator-btn"
                disabled={generatorLoading}
                className="w-full bg-brand-orange hover:bg-brand-orange-dark disabled:bg-gray-400 text-white py-4 rounded-xl font-sans text-sm font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <Palette className="h-4.5 w-4.5" />
                {generatorLoading ? "AI 디자이너가 펜을 잡는 중..." : "AI 명예 스티커 명찰 뱃지 제작하기"}
              </button>
            </form>
          </div>

          {/* Results Output Canvas */}
          <div className="lg:col-span-7 bg-white border-2 border-brand-orange-light p-6 sm:p-8 rounded-3xl min-h-[420px] flex flex-col justify-between items-center space-y-6 shadow-sm" id="generator-result-panel">
            <h3 className="font-sans font-black text-base text-brand-text flex items-center gap-2 border-b border-brand-orange-light pb-3 w-full text-left">
              <CheckCircle className="h-5 w-5 text-brand-orange" />
              단계 3: 우리 아이 명예 스티커 실물 결과 인쇄지
            </h3>

            {generatorLoading ? (
              <div className="space-y-4 py-16 text-center">
                <div className="relative w-12 h-12 mx-auto">
                  <div className="absolute inset-0 border-4 border-brand-orange/20 rounded-full animate-ping" />
                  <div className="absolute inset-0 border-4 border-brand-orange rounded-full" />
                </div>
                <p className="text-sm text-brand-orange font-black">Gemini Flash가 맞춤 일러스트를 작화하고 있습니다...</p>
                <p className="text-[10px] text-brand-muted font-bold">평균 5~10초 가량 소요됩니다. 조금만 기다려주세요.</p>
              </div>
            ) : generatedImageUrl ? (
              <div className="text-center space-y-6 animate-scale-up" id="badge-result-card">
                {/* Simulated Certificate Sticker */}
                <div className="bg-brand-bg border-4 border-brand-orange-light p-6 rounded-3xl max-w-sm mx-auto shadow-md space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-16 h-16 bg-brand-orange/10 rounded-br-3xl border-r-2 border-b-2 border-brand-orange-light flex items-center justify-center">
                    <Heart className="h-6 w-6 text-brand-orange" />
                  </div>
                  
                  {/* Generated Image element */}
                  <img
                    src={generatedImageUrl}
                    alt="Generated Dog Badge"
                    className="w-56 h-56 object-cover rounded-full border-4 border-brand-orange mx-auto shadow-md animate-scale-up"
                    referrerPolicy="no-referrer"
                  />

                  <div className="space-y-1 pt-2">
                    <h4 className="font-sans font-black text-brand-orange text-lg tracking-wide uppercase">
                      {dogName}
                    </h4>
                    <p className="text-[10px] text-brand-text tracking-widest leading-none font-mono font-bold uppercase">
                      Big Paw Club Honorary Member
                    </p>
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <a
                    href={generatedImageUrl}
                    download={`${dogName}_bigpaw_badge.png`}
                    className="bg-white hover:bg-brand-orange-light/20 border-2 border-brand-orange text-brand-orange px-5 py-2.5 rounded-2xl font-sans text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-sm"
                  >
                    <Download className="h-4 w-4" />
                    명찰 고화질 다운로드
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center py-24 text-brand-muted space-y-2">
                <Palette className="h-10 w-10 text-brand-orange-light mx-auto" />
                <p className="font-black text-sm text-brand-text">일러스트 출력 대기 중</p>
                <p className="text-xs font-bold">왼쪽 폼에 이름을 적고 버튼을 누르면 이 세상 단 하나뿐인 명찰 뱃지가 생성됩니다.</p>
              </div>
            )}

            <div className="bg-brand-orange-light/10 p-4 border border-brand-orange-light/50 rounded-2xl flex items-start gap-2 text-xs text-brand-muted font-semibold w-full text-left">
              <AlertCircle className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
              <span>
                <strong>이용 가이드</strong>: 생성된 이미지는 영구 다운로드하여 아이들의 하네스 네임텍, 수제 간식 부착 라벨, 혹은 입학 졸업 축하 프레임 배경 이미지로 이쁘게 편집 활용하실 수 있습니다!
              </span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
