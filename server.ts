import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", author: "ThS. NGƯT Nguyễn Bùi Thùy Linh", app: "Gia Sư Sách Bài Tập Tiếng Anh 11" });
});

// AI Tutor Explain Endpoint
app.post("/api/tutor/explain", async (req, res) => {
  try {
    const { question, options, userAnswer, correctAnswer, explanation, unitTitle, studentName } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback explanation if API key is not yet set
      return res.json({
        success: true,
        answer: `**Gia Sư ThS. NGƯT Nguyễn Bùi Thùy Linh hướng dẫn:**\n\n- **Đáp án chính xác:** ${correctAnswer}\n- **Phân tích ngữ pháp:** ${explanation || "Dựa vào quy tắc trong Sách bài tập Tiếng Anh 11 Global Success."}\n\n💡 *Lời khuyên:* Em ${studentName ? studentName : "học sinh"} hãy chú ý ghi chép cấu trúc này vào sổ tay để không bị nhầm lẫn trong các bài kiểm tra nhé!`,
      });
    }

    const prompt = `Bạn là Trợ lý Gia sư ảo đại diện cho Thạc sĩ, Nhà giáo Ưu tú Nguyễn Bùi Thùy Linh, đồng hành cùng học sinh lớp 11 ôn tập Sách Bài Tập Tiếng Anh 11 (Global Success - Pearson & NXBGD).
Hãy giải thích thật dễ hiểu, sư phạm, chuẩn mực, ân cần cho học sinh: ${studentName || "Em học sinh"}.

Thông tin bài tập:
- Bài học: ${unitTitle || "Chương trình Tiếng Anh 11 Global Success"}
- Câu hỏi: "${question}"
- Các phương án: ${Array.isArray(options) ? options.join(" | ") : options}
- Đáp án của học sinh: ${userAnswer || "Chưa chọn"}
- Đáp án đúng: ${correctAnswer}
- Gợi ý sách giáo khoa: ${explanation}

Yêu cầu giải thích:
1. Xác định kiến thức trọng tâm (Thì, Dạng động từ, Cụm từ cố định, Mệnh đề phân từ, Câu chẻ, hay Ngữ điệu...).
2. Dịch nghĩa câu hỏi và các đáp án sang tiếng Việt chuẩn.
3. Giải thích từng bước tại sao chọn đáp án đúng và vì sao các đáp án còn lại chưa chính xác (bẫy thường gặp).
4. Cung cấp 1 ví dụ tương tự để học sinh ghi nhớ.
5. Lời động viên ngắn từ cô Thùy Linh.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là Gia Sư Sách Bài Tập Tiếng Anh 11, với phong cách giảng dạy chuẩn mực của ThS. NGƯT Nguyễn Bùi Thùy Linh: ân cần, mạch lạc, dễ nhớ, tập trung vào mẹo làm bài thi THPT.",
      },
    });

    res.json({
      success: true,
      answer: response.text || explanation,
    });
  } catch (error: any) {
    console.error("Gemini Explain Error:", error);
    res.status(500).json({
      success: false,
      error: "Không thể kết nối đến Gia sư AI lúc này. Vui lòng xem phần giải thích có sẵn.",
      fallback: req.body.explanation,
    });
  }
});

// AI Tutor Chat / Ask custom grammar question
app.post("/api/tutor/chat", async (req, res) => {
  try {
    const { message, studentName, studentClass, currentUnit } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        success: true,
        reply: `Chào em ${studentName || "học sinh"} (Lớp ${studentClass || "11"})! Hiện tại hệ thống đang sử dụng dữ liệu lý thuyết Sách bài tập Tiếng Anh 11 chuẩn. Em hãy xem thêm phần "Tra cứu Lý thuyết & Từ vựng" ở thanh menu để ôn tập nhé!`,
      });
    }

    const prompt = `Học sinh ${studentName || "em"} lớp ${studentClass || "11"} đang ôn tập ${currentUnit || "Tiếng Anh 11 Global Success"} và hỏi: "${message}".
Hãy trả lời ngắn gọn, chuẩn xác ngữ pháp tiếng Anh THPT 11, có ví dụ minh họa và dịch nghĩa tiếng Việt. Xưng hô: Cô Thùy Linh - Em.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là Thạc sĩ, Nhà giáo Ưu tú Nguyễn Bùi Thùy Linh - tác giả ứng dụng Gia Sư Sách Bài Tập Tiếng Anh 11. Hãy giảng bài tận tình, chuẩn ngữ pháp Global Success 11.",
      },
    });

    res.json({
      success: true,
      reply: response.text,
    });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({
      success: false,
      reply: "Rất tiếc đã có gián đoạn kết nối. Em vui lòng thử lại sau giây lát nhé!",
    });
  }
});

// Mount Vite middleware in development or static in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
