import React, { useState } from "react";
import { Bot, Send, User, Sparkles, Loader2 } from "lucide-react";

interface AITutorChatProps {
  studentName?: string;
  studentClass?: string;
}

export const AITutorChat: React.FC<AITutorChatProps> = ({ studentName, studentClass }) => {
  const [messages, setMessages] = useState<Array<{ role: "user" | "tutor"; text: string }>>([
    {
      role: "tutor",
      text: `Chào em ${studentName || "học sinh"}! Cô Thùy Linh rất vui được đồng hành cùng em ôn tập Sách Bài Tập Tiếng Anh 11. Em đang gặp khó khăn ở phần ngữ pháp, từ vựng hay dạng bài tập nào cần cô giải đáp không?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setLoading(true);

    try {
      const res = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          studentName: studentName || "học sinh",
          studentClass: studentClass || "11",
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "tutor", text: data.reply || "Cô đã ghi nhận câu hỏi của em." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "tutor",
          text: "Rất tiếc có sự gián đoạn kết nối. Em hãy thử lại hoặc tra cứu trong mục Lý thuyết nhé!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col h-[650px]">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-indigo-700 to-blue-800 p-4 text-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-emerald-300" />
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base">Gia Sư Ảo - ThS. NGƯT Nguyễn Bùi Thùy Linh</h3>
            <p className="text-[11px] text-blue-100">Giải đáp chuyên sâu mọi cấu trúc Sách bài tập Tiếng Anh 11</p>
          </div>
        </div>

        {/* Message Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "tutor" && (
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white rounded-tr-none"
                    : "bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-2xs"
                }`}
              >
                {m.text}
              </div>
              {m.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 italic p-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              <span>Cô Thùy Linh đang biên soạn lời giải...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nhập câu hỏi ngữ pháp hoặc bài tập cần cô hướng dẫn..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
