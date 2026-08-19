import React from "react";
import { GraduationCap, Award, Sparkles, BookOpen, Clock, Bot, Award as CertificateIcon } from "lucide-react";

interface HeaderProps {
  activeTab: "quiz" | "theory" | "tutor" | "history";
  setActiveTab: (tab: "quiz" | "theory" | "tutor" | "history") => void;
  studentName?: string;
  studentClass?: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  studentName,
  studentClass,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-blue-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
          {/* Brand Identity: Blue & Orange Vibrant */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-orange-500 flex items-center justify-center text-white shadow-md shadow-blue-200 shrink-0">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-blue-950 uppercase">
                  GIA SƯ SÁCH BÀI TẬP TIẾNG ANH LỚP 11
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-800 border border-orange-200">
                  Global Success
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium flex items-center gap-1.5 mt-0.5">
                <Award className="w-4 h-4 text-orange-500 shrink-0 inline" />
                <span>Tác giả:</span>
                <strong className="text-blue-900 font-bold">
                  THẠC SĨ, NHÀ GIÁO ƯU TÚ - NGUYỄN BÙI THÙY LINH
                </strong>
              </p>
            </div>
          </div>

          {/* Student Status Badge */}
          {studentName && (
            <div className="hidden lg:flex items-center gap-3 bg-blue-50/70 border border-blue-200 rounded-xl px-3.5 py-1.5 text-xs text-slate-700">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Học sinh: <strong className="text-blue-950 font-bold">{studentName}</strong>
              </span>
              {studentClass && (
                <>
                  <span className="text-blue-200">|</span>
                  <span className="bg-orange-100 text-orange-800 font-bold px-2 py-0.5 rounded-md border border-orange-200">
                    Lớp {studentClass}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Navigation Tabs (Blue & Orange Active states) */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-2 border-t border-slate-100 no-scrollbar">
          <button
            id="tab-quiz-btn"
            onClick={() => setActiveTab("quiz")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "quiz"
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "text-slate-600 hover:text-blue-900 hover:bg-blue-50/70"
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Luyện Tập & Thi Thử</span>
          </button>

          <button
            id="tab-theory-btn"
            onClick={() => setActiveTab("theory")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "theory"
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "text-slate-600 hover:text-blue-900 hover:bg-blue-50/70"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Tra Cứu Lý Thuyết & Từ Vựng</span>
          </button>

          <button
            id="tab-tutor-btn"
            onClick={() => setActiveTab("tutor")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "tutor"
                ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                : "text-slate-600 hover:text-orange-800 hover:bg-orange-50/70"
            }`}
          >
            <Bot className="w-4 h-4 text-amber-300" />
            <span>Hỏi Gia Sư AI Cô Thùy Linh</span>
          </button>

          <button
            id="tab-history-btn"
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "history"
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "text-slate-600 hover:text-blue-900 hover:bg-blue-50/70"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Lịch Sử Bài Làm & Chứng Nhận</span>
          </button>
        </div>
      </div>
    </header>
  );
};
