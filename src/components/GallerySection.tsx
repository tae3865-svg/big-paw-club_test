import React, { useState, useEffect } from "react";
import { GalleryItem } from "../types";
import { 
  Plus, 
  Search, 
  Play, 
  Image as ImageIcon, 
  Trash, 
  Upload, 
  Settings,
  X,
  AlertCircle
} from "lucide-react";

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Filters
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchBreed, setSearchBreed] = useState<string>("");

  // Admin Modal state
  const [isAdminMode, setIsAdminMode] = useState(false);
  
  // Form fields
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"image" | "video">("image");
  const [category, setCategory] = useState<"rooftop" | "indoor" | "hotel" | "training">("rooftop");
  const [url, setUrl] = useState("");
  const [breed, setBreed] = useState("");
  
  // File drag & drop simulated state
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileBase64, setSelectedFileBase64] = useState("");

  const categories = [
    { id: "all", label: "전체" },
    { id: "rooftop", label: "옥상정원" },
    { id: "indoor", label: "실내놀이터" },
    { id: "hotel", label: "호텔링" },
    { id: "training", label: "훈련활동" }
  ];

  // Fetch from Express API
  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/gallery");
      if (!res.ok) throw new Error("갤러리 데이터를 불러오지 못했습니다.");
      const data = await res.json();
      setItems(data.galleryItems || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // Handle image drag-and-drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      readFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      readFile(e.target.files[0]);
    }
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedFileBase64(reader.result as string);
      setUrl(reader.result as string); // base64 representation
    };
    reader.readAsDataURL(file);
  };

  // Preset dog images for quick insert
  const fillPresetUrl = (presetNum: number) => {
    const presets = [
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800", // Cute Golden Beagle
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=800", // Puppy playing
      "https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?q=80&w=800", // Border Collie run
    ];
    setUrl(presets[presetNum]);
    setSelectedFileBase64(""); // reset local upload
  };

  // Submit new gallery item to Express API
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url || !category) {
      alert("모든 필수 항목을 입력해주세요.");
      return;
    }

    try {
      const payload = {
        title,
        type,
        category,
        url,
        breed,
        isEmbed: type === "video"
      };

      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("업로드 요청에 실패했습니다.");
      
      const result = await res.json();
      if (result.success) {
        // Reset and refresh
        setTitle("");
        setUrl("");
        setBreed("");
        setSelectedFileBase64("");
        setIsAdminMode(false);
        fetchGallery();
      }
    } catch (err: any) {
      alert("에러: " + err.message);
    }
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    const categoryMatch = activeCategory === "all" || item.category === activeCategory;
    const breedMatch = !searchBreed || (item.breed && item.breed.toLowerCase().includes(searchBreed.toLowerCase()));
    return categoryMatch && breedMatch;
  });

  return (
    <div className="space-y-12 py-10" id="gallery-view">
      {/* Intro section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6" id="gallery-intro">
        <div className="space-y-3">
          <span className="text-brand-orange text-xs font-sans font-bold uppercase tracking-widest bg-brand-orange/10 px-3.5 py-1.5 rounded-full inline-block">
            Big Paw Realtime Live Feed
          </span>
          <h1 className="font-sans font-black text-3xl text-brand-text tracking-tight">
            오늘의 빅포 갤러리
          </h1>
          <p className="text-brand-muted text-sm font-bold">
            옥상 정원에서 신나게 질주하는 아이들부터 훈련 교정 모습까지, 매일 업로드되는 투명한 일상 현장입니다.
          </p>
        </div>

        {/* Toggle Admin View */}
        <button
          id="toggle-admin-btn"
          onClick={() => setIsAdminMode(true)}
          className="bg-white text-brand-orange hover:bg-brand-orange-light/15 border-2 border-brand-orange-light px-5 py-3 rounded-2xl font-sans text-sm font-bold flex items-center gap-2 transition-all self-stretch md:self-auto justify-center shadow-sm"
        >
          <Settings className="h-4 w-4" />
          관리자 갤러리 업로드 모드
        </button>
      </section>

      {/* Filter and Search Bar */}
      <section className="bg-white border-2 border-brand-orange-light p-4 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm" id="gallery-control-bar">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto" id="gallery-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`tab-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-sans transition-all w-[31%] sm:w-auto shrink-0 ${
                activeCategory === cat.id
                  ? "bg-brand-orange text-white shadow-sm"
                  : "text-brand-muted hover:text-brand-text hover:bg-brand-orange-light/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Breed Search Input */}
        <div className="relative w-full md:w-72" id="gallery-breed-search">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-orange" />
          <input
            type="text"
            id="breed-search-input"
            value={searchBreed}
            onChange={(e) => setSearchBreed(e.target.value)}
            placeholder="특정 견종 필터링 (예: 비숑, 리트리버)"
            className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
          />
        </div>
      </section>

      {/* Gallery Feed Grid */}
      {loading ? (
        <div className="text-center py-20 text-brand-muted font-bold">사진 피드를 동기화하고 있습니다...</div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-24 bg-white border-2 border-brand-orange-light rounded-3xl" id="no-gallery-results">
          <AlertCircle className="h-10 w-10 text-brand-orange mx-auto mb-3" />
          <p className="text-brand-text text-base font-sans font-black">선택한 조건의 갤러리 게시물이 없습니다.</p>
          <p className="text-xs text-brand-muted font-semibold mt-1">카테고리를 바꾸거나 견종 검색어를 지워보세요.</p>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-item-card-${item.id}`}
              className="bg-white border-2 border-brand-orange-light rounded-3xl overflow-hidden hover:border-brand-orange transition-all duration-300 group shadow-sm flex flex-col justify-between"
            >
              {/* Media Container */}
              <div className="h-64 overflow-hidden relative bg-brand-bg">
                {item.type === "video" && item.isEmbed ? (
                  <iframe
                    src={item.url}
                    title={item.title}
                    className="w-full h-full object-cover"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : item.type === "video" ? (
                  <video
                    src={item.url}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Media Indicator Badge */}
                <div className="absolute top-4 left-4 bg-brand-text/90 border border-brand-orange-light/50 text-xs font-bold rounded-lg px-2.5 py-1 text-white z-10 flex items-center gap-1.5 backdrop-blur-sm">
                  {item.type === "video" ? (
                    <>
                      <Play className="h-3 w-3 text-brand-orange fill-brand-orange" />
                      <span>LIVE VIDEO</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3 w-3 text-brand-orange" />
                      <span>SNAPSHOT</span>
                    </>
                  )}
                </div>
              </div>

              {/* Text Information */}
              <div className="p-5 space-y-3">
                <span className="text-brand-orange text-[11px] font-mono font-bold uppercase tracking-wider bg-brand-orange/10 px-2.5 py-1 rounded-md">
                  {categories.find((c) => c.id === item.category)?.label}
                </span>
                <h3 className="font-sans font-black text-sm sm:text-base text-brand-text line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                {item.breed && (
                  <div className="flex items-center gap-1 text-xs text-brand-muted font-bold pt-1.5 border-t border-brand-orange-light">
                    <span className="text-brand-orange">견종:</span>
                    <span className="font-sans text-brand-text">{item.breed}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Admin Upload Dialog (Modal) */}
      {isAdminMode && (
        <div className="fixed inset-0 bg-brand-text/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" id="admin-upload-modal">
          <div className="bg-white border-4 border-brand-orange rounded-3xl w-full max-w-xl p-6 sm:p-8 relative space-y-6 shadow-md animate-scale-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-brand-orange-light pb-4">
              <div className="flex items-center space-x-2">
                <Settings className="h-5 w-5 text-brand-orange" />
                <h2 className="font-sans font-black text-lg text-brand-text">현장 갤러리 영상/사진 업로드</h2>
              </div>
              <button
                onClick={() => setIsAdminMode(false)}
                className="text-brand-muted hover:text-brand-text p-1"
                id="close-modal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleUploadSubmit} className="space-y-4 text-sm font-sans text-brand-muted">
              
              {/* Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-brand-text uppercase">게시물 제목 *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="예: 실내놀이터에서 공놀이중인 리트리버 무리"
                  className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-2.5 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                />
              </div>

              {/* Row: Type and Category */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">미디어 형식</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as "image" | "video")}
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-3 py-2.5 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white font-bold"
                  >
                    <option value="image">사진 (Image)</option>
                    <option value="video">동영상 (YouTube Embed 등)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-brand-text uppercase">소속 카테고리</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-3 py-2.5 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white font-bold"
                  >
                    <option value="rooftop">옥상정원</option>
                    <option value="indoor">실내놀이터</option>
                    <option value="hotel">호텔링</option>
                    <option value="training">훈련활동</option>
                  </select>
                </div>
              </div>

              {/* Dog Breed */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-brand-text uppercase">출연 강아지 견종</label>
                <input
                  type="text"
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="예: 포메라니안, 믹스견, 비숑 프리제"
                  className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-2.5 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                />
              </div>

              {/* File upload/URL choice based on Type */}
              {type === "image" ? (
                <div className="space-y-3">
                  <label className="block text-xs font-black text-brand-text uppercase">이미지 파일 등록 *</label>
                  
                  {/* Simulated Drag & Drop box */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                      dragActive 
                        ? "border-brand-orange bg-brand-orange/5" 
                        : "border-brand-orange-light hover:border-brand-orange"
                    }`}
                  >
                    <input
                      type="file"
                      id="image-file-input"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="image-file-input" className="cursor-pointer space-y-2 block">
                      <Upload className="h-8 w-8 text-brand-orange mx-auto" />
                      <p className="text-xs text-brand-text font-black">드래그 앤 드롭 또는 클릭하여 업로드</p>
                      <p className="text-[10px] text-brand-muted font-bold">PNG, JPG, JPEG 이미지 지원</p>
                    </label>
                  </div>

                  {selectedFileBase64 && (
                    <div className="flex items-center space-x-2 bg-brand-orange-light/20 text-brand-text border border-brand-orange-light p-2 rounded-xl text-xs font-bold">
                      <ImageIcon className="h-4 w-4 text-brand-orange shrink-0" />
                      <span className="truncate">업로드된 이미지 로딩 완료 (Base64 변환 완료)</span>
                    </div>
                  )}

                  {/* Preset alternatives */}
                  <div className="space-y-1.5">
                    <p className="text-[10px] text-brand-muted font-bold">또는 아래 예시 고화질 강아지 사진 클릭하여 자동선택:</p>
                    <div className="flex space-x-2">
                      <button type="button" onClick={() => fillPresetUrl(0)} className="text-[10px] bg-brand-bg text-brand-text px-2.5 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                        골든 비글 사진
                      </button>
                      <button type="button" onClick={() => fillPresetUrl(1)} className="text-[10px] bg-brand-bg text-brand-text px-2.5 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                        귀여운 비숑 사진
                      </button>
                      <button type="button" onClick={() => fillPresetUrl(2)} className="text-[10px] bg-brand-bg text-brand-text px-2.5 py-1.5 rounded-lg border border-brand-orange-light hover:border-brand-orange hover:bg-white font-bold">
                        보더콜리 질주 사진
                      </button>
                    </div>
                  </div>

                  {/* Manual URL link */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-black text-brand-text uppercase">이미지 URL 직접 주소입력 (선택)</label>
                    <input
                      type="text"
                      value={url.startsWith("data:") ? "" : url}
                      onChange={(e) => {
                        setUrl(e.target.value);
                        setSelectedFileBase64("");
                      }}
                      placeholder="https://images.unsplash.com/... 또는 직접 이미지 링크"
                      className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-2 rounded-xl text-xs focus:outline-none placeholder-brand-muted/60 font-medium"
                    />
                  </div>
                </div>
              ) : (
                /* Video choice */
                <div className="space-y-3">
                  <label className="block text-xs font-black text-brand-text uppercase">동영상 주소 (유튜브/Vimeo 링크 등) *</label>
                  <input
                    type="text"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="예: https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    className="w-full bg-brand-bg border-2 border-brand-orange-light/50 text-brand-text px-4 py-2.5 rounded-xl focus:outline-none focus:border-brand-orange focus:bg-white placeholder-brand-muted/60 font-medium"
                  />
                  <p className="text-[10px] text-brand-muted font-bold italic">
                    * 유튜브 표준 시청 링크나 주소를 등록하면 서버에서 자동으로 임베드(iframe) 주소로 정밀 파싱해 줍니다.
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-brand-orange-light">
                <button
                  type="button"
                  onClick={() => setIsAdminMode(false)}
                  className="flex-1 bg-transparent border-2 border-brand-orange-light hover:bg-brand-orange-light/10 text-brand-muted font-bold py-3.5 rounded-2xl transition-colors"
                >
                  취소하기
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-orange hover:bg-brand-orange-dark text-white py-3.5 rounded-2xl font-bold transition-all shadow-[0_4px_0_0_#ea580c] active:translate-y-1 active:shadow-none"
                >
                  업로드 완료하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
