import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Enable larger limits for base64 image uploads
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Mock Database in memory (for persistent features during runtime)
interface Booking {
  id: string;
  guardianName: string;
  guardianPhone: string;
  dogName: string;
  dogBreed: string;
  dogAge: number;
  dogGender: "male" | "female";
  isNeutered: boolean;
  dogWeight: number;
  serviceType: "kindergarten" | "hotel" | "counseling";
  bookingDate: string;
  bookingTime: string;
  notes: string;
  createdAt: string;
  status: "pending" | "confirmed";
}

interface GalleryItem {
  id: string;
  title: string;
  type: "image" | "video";
  category: "rooftop" | "indoor" | "hotel" | "training";
  url: string;
  breed?: string;
  isEmbed?: boolean;
}

const bookings: Booking[] = [];

const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "100평 독점 루프탑 야외 천연잔디정원에서 전속력 쾌속 질주!",
    type: "image",
    category: "rooftop",
    url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=1000",
    breed: "골든 리트리버, 시베리안 허스키",
  },
  {
    id: "g2",
    title: "하늘 정원에서 시원한 봄바람을 맞으며 미소 짓는 사모예드 하루",
    type: "image",
    category: "rooftop",
    url: "https://images.unsplash.com/photo-1529429617329-84d1e0c08006?q=80&w=1000",
    breed: "사모예드",
  },
  {
    id: "g3",
    title: "통창으로 햇살이 가득 들어오는 드넓고 쾌적한 4층 실내 플레이그라운드",
    type: "image",
    category: "indoor",
    url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1000",
    breed: "보더콜리 코코, 스탠다드 푸들",
  },
  {
    id: "g4",
    title: "어질리티 허들 장애물을 가볍게 척척 비행하는 지능 만점 보더콜리",
    type: "image",
    category: "training",
    url: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?q=80&w=1000",
    breed: "보더콜리",
  },
  {
    id: "g5",
    title: "도보 5분 부산시민공원 잔디광장 매일 야외 오감 자극 산책 & 카밍 시그널 줄당김 완화 소그룹 워킹 교육",
    type: "image",
    category: "training",
    url: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=1000",
    breed: "골든 리트리버 보리, 리트리버 동생들",
  },
  {
    id: "g6",
    title: "음향 사운드 테라피와 개별 온도 제어 장치를 완비한 호텔룸 안락한 수면 시간",
    type: "image",
    category: "hotel",
    url: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000",
    breed: "말라뮤트 장군이",
  },
  {
    id: "g7",
    title: "폭신폭신 가위컷 미용을 대기하며 애교 부리는 올드 잉글리쉬 쉽독 단추",
    type: "image",
    category: "indoor",
    url: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1000",
    breed: "올드 잉글리쉬 쉽독",
  },
  {
    id: "g8",
    title: "유튜브 - 크니까 더 사랑스럽다! 대형견 전용 빅포클럽의 평화로운 하루 일상 브이로그",
    type: "video",
    category: "rooftop",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    isEmbed: true,
    breed: "골든 리트리버, 사모예드, 보더콜리",
  },
  {
    id: "g9",
    title: "부산시민공원의 푸르른 숲길을 따라 냄새를 맡으며 스트레스를 완전히 해소하는 힐링 아웃도어 타임",
    type: "image",
    category: "training",
    url: "https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=1000",
    breed: "래브라도 리트리버, 믹스견 누리",
  },
];

// 1. API - Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. API - Get Bookings
app.get("/api/bookings", (req, res) => {
  res.json({ bookings });
});

// 3. API - Create Booking
app.post("/api/bookings", (req, res) => {
  try {
    const {
      guardianName,
      guardianPhone,
      dogName,
      dogBreed,
      dogAge,
      dogGender,
      isNeutered,
      dogWeight,
      serviceType,
      bookingDate,
      bookingTime,
      notes,
    } = req.body;

    if (!guardianName || !guardianPhone || !dogName || !dogBreed || !dogWeight || !bookingDate || !bookingTime) {
      return res.status(400).json({ error: "필수 입력 항목이 누락되었습니다." });
    }

    const newBooking: Booking = {
      id: "b_" + Date.now(),
      guardianName,
      guardianPhone,
      dogName,
      dogBreed,
      dogAge: Number(dogAge) || 0,
      dogGender,
      isNeutered: !!isNeutered,
      dogWeight: Number(dogWeight) || 0,
      serviceType,
      bookingDate,
      bookingTime,
      notes: notes || "",
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    bookings.push(newBooking);
    res.status(201).json({ success: true, booking: newBooking });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. API - Get Gallery Items
app.get("/api/gallery", (req, res) => {
  res.json({ galleryItems });
});

// 5. API - Create Gallery Item (Admin Simulation)
app.post("/api/gallery", (req, res) => {
  try {
    const { title, type, category, url, breed, isEmbed } = req.body;

    if (!title || !url || !category) {
      return res.status(400).json({ error: "제목, URL, 카테고리는 필수 입력 사항입니다." });
    }

    const newItem: GalleryItem = {
      id: "g_" + Date.now(),
      title,
      type: type || "image",
      category,
      url,
      breed: breed || "미확인",
      isEmbed: !!isEmbed || url.includes("embed") || url.includes("youtube.com") || url.includes("vimeo.com"),
    };

    // If it's a YouTube link, try to auto-convert to embed URL if it's not already
    if (newItem.type === "video") {
      newItem.isEmbed = true;
      if (url.includes("watch?v=")) {
        const videoId = url.split("v=")[1]?.split("&")[0];
        if (videoId) {
          newItem.url = `https://www.youtube.com/embed/${videoId}`;
        }
      } else if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1]?.split("?")[0];
        if (videoId) {
          newItem.url = `https://www.youtube.com/embed/${videoId}`;
        }
      }
    }

    galleryItems.unshift(newItem); // Add to beginning
    res.status(201).json({ success: true, item: newItem });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 6. API - Analyze Dog Photo using gemini-3.1-pro-preview (Image Understanding)
app.post("/api/analyze-dog", async (req, res) => {
  try {
    const { base64Image, mimeType, prompt: userPrompt } = req.body;

    if (!base64Image || !mimeType) {
      return res.status(400).json({ error: "분석할 이미지 데이터가 없습니다." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API 키가 서버에 구성되지 않았습니다. Settings > Secrets에서 등록해 주세요." });
    }

    // System instruction and structured breakdown
    const promptText = userPrompt || `
      당신은 '빅포클럽'의 수석 행동교정 훈련사이자 반려견 기질 분석 전문가입니다.
      보호자가 업로드한 반려견의 사진을 보고, 아래 항목들을 정성스럽고 전문적으로 분석하여 친근한 한국어로 대답해주세요:
      
      1. 견종 예측 및 특징: (사진의 강아지 품종이나 믹스견 추정, 모색, 외형적 특징)
      2. 사진으로 보는 현재 상태/감정: (자세, 귀나 꼬리의 모양, 표정 등으로 미루어 본 감정 상태나 스트레스 지수)
      3. 예상 에너지 레벨 & 놀이 성향: (중대형견 기준 에너지 레벨 1~5점 척도, 다른 개들과의 소셜 성향 추정)
      4. 빅포클럽 추천 맞춤 프로그램: (빅포클럽의 '옥상 정원 모닝 런', '두뇌 팡팡 긍정 훈련', '노즈워크 어질리티' 중 어떤 활동에 잘 어울리는지 및 이유)
      5. 수석 훈련사의 한줄 코멘트: (보호자에게 주는 꿀팁이나 입학 시 유용한 칭찬 조언)

      답변은 마크다운(Markdown) 포맷으로 작성해주세요. 부드럽고 반려견에 대한 애정이 담긴 어조(예: ~입니다, ~해요)를 사용해주세요.
    `;

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Image,
      },
    };

    const textPart = {
      text: promptText,
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: { parts: [imagePart, textPart] },
    });

    const analysisResult = response.text || "분석 결과를 생성하지 못했습니다.";
    res.json({ result: analysisResult });
  } catch (error: any) {
    console.error("Gemini Image Understanding Error:", error);
    res.status(500).json({ error: error.message || "이미지 분석 과정 중 에러가 발생했습니다." });
  }
});

// 7. API - Generate custom dog nametag using gemini-2.5-flash-image
app.post("/api/generate-tag", async (req, res) => {
  try {
    const { prompt: userPrompt, dogName, style } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API 키가 구성되지 않았습니다." });
    }

    // Create a detailed prompt for generating a high-quality name tag/illustration
    const styleDescription = style === "cartoon" 
      ? "cute playful vector 3D cartoon style illustration, bright colorful solid background" 
      : style === "watercolor" 
      ? "soft gentle artistic watercolor painting, detailed pastel color palette, clean white background" 
      : "realistic high-quality warm studio portrait photography, gentle lighting";

    const enhancedPrompt = `A custom dog nametag badge with the name "${dogName || 'Big Paw'}". ${styleDescription}. Centered focused close-up artwork of a happy dog corresponding to: ${userPrompt || 'a cute puppy'}. Beautiful round border, vibrant colors, premium professional design, suitable for a dog school graduation certificate emblem.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: enhancedPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let base64Image = "";
    
    // Find the inlineData part in the candidates response
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Image = part.inlineData.data;
          break;
        }
      }
    }

    if (!base64Image) {
      // Look elsewhere in response or check text (some times text is returned instead of error)
      console.error("No inlineData image found in candidates", JSON.stringify(response));
      return res.status(500).json({ error: "이미지 생성을 완료했으나 이미지 데이터를 받지 못했습니다. 상세내용: " + (response.text || "") });
    }

    res.json({ imageUrl: `data:image/png;base64,${base64Image}` });
  } catch (error: any) {
    console.error("Gemini Image Generation Error:", error);
    res.status(500).json({ error: error.message || "이미지 생성 도중 에러가 발생했습니다." });
  }
});

// Serve frontend with Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files
    app.use(express.static(distPath));
    
    // Serve index.html for SPA fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
