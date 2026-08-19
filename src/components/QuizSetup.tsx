import React, { useState } from "react";
import { User, BookOpen, Layers, CheckCircle2, Play, Flame, HelpCircle, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { UNITS_DATA } from "../data/units";
import { DifficultyLevel, QuizConfig } from "../types";

interface QuizSetupProps {
  onStartQuiz: (config: QuizConfig) => void;
  initialConfig?: Partial<QuizConfig>;
}

export const QuizSetup: React.FC<QuizSetupProps> = ({ onStartQuiz, initialConfig }) => {
  const [studentName, setStudentName] = useState(initialConfig?.studentName || "");
  const [studentClass, setStudentClass] = useState(initialConfig?.studentClass || "");
  const [unitId, setUnitId] = useState(initialConfig?.unitId || "all");
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(initialConfig?.difficulty || "tong_hop");
  const [questionCount, setQuestionCount] = useState<number>(initialConfig?.questionCount || 15);
  const [mode, setMode] = useState<"test" | "practice">(initialConfig?.mode || "practice");
  const [nameError, setNameError] = useState(false);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setNameError(true);
      const el = document.getElementById("student-name-input");
      if (el) el.focus();
      return;
    }
    setNameError(false);

    onStartQuiz({
      studentName: studentName.trim(),
      studentClass: studentClass.trim() || "11",
      unitId,
      difficulty,
      questionCount: Math.min(30, Math.max(1, questionCount)),
      mode,
    });
  };

  const selectedUnit = UNITS_DATA.find((u) => u.id === unitId) || UNITS_DATA[0];

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      {/* Vibrant Blue & Orange Intro Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-900/10 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-3 text-amber-200 border border-white/20">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            Hệ Thống Ôn Tập Chuẩn Sách Bài Tập Tiếng Anh 11
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            GIA SƯ SÁCH BÀI TẬP TIẾNG ANH 11
          </h2>
          <p className="text-blue-50 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Ngân hàng câu hỏi phân tầng 3 mức độ, bám sát Sách bài tập Global Success 11.
            Biên soạn & Giám sát: <strong className="text-white">ThS. NGƯT Nguyễn Bùi Thùy Linh</strong>.
          </p>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleStart} className="bg-white border-2 border-blue-100 rounded-3xl shadow-sm p-6 sm:p-8 space-y-8">
        {/* Section 1: Thông tin học sinh */}
        <div>
          <div className="flex items-center gap-2 text-blue-950 font-black text-base sm:text-lg mb-4 border-b border-blue-50 pb-2">
            <User className="w-5 h-5 text-orange-500" />
            <span>1. THÔNG TIN HỌC SINH</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="student-name-input" className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Họ và Tên Học Sinh <span className="text-orange-500">*</span>
              </label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  if (e.target.value.trim()) setNameError(false);
                }}
                placeholder="Ví dụ: Nguyễn Văn An"
                className={`w-full px-4 py-2.5 rounded-2xl border-2 ${
                  nameError
                    ? "border-orange-400 bg-orange-50/50 ring-2 ring-orange-200"
                    : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                } text-slate-900 text-sm font-semibold transition-all outline-hidden`}
              />
              {nameError && (
                <p className="text-orange-600 text-xs font-semibold mt-1.5">Vui lòng nhập họ và tên của em để bắt đầu bài làm và nhận Giấy Khen.</p>
              )}
            </div>

            <div>
              <label htmlFor="student-class-input" className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Lớp Học
              </label>
              <input
                id="student-class-input"
                type="text"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="Ví dụ: 11A1, 11D2, 11 Chuyên..."
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-slate-900 text-sm font-semibold transition-all outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Chọn Bài Học */}
        <div>
          <div className="flex items-center gap-2 text-blue-950 font-black text-base sm:text-lg mb-4 border-b border-blue-50 pb-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span>2. CHỌN BÀI HỌC (UNIT)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
            {UNITS_DATA.map((u) => {
              const isSelected = unitId === u.id;
              return (
                <div
                  key={u.id}
                  id={`unit-card-${u.id}`}
                  onClick={() => setUnitId(u.id)}
                  className={`p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/80 ring-2 ring-blue-200"
                      : "border-slate-200 hover:border-blue-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-lg ${
                            u.isTest
                              ? "bg-orange-100 text-orange-800"
                              : u.id === "all"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {typeof u.unitNumber === "number" ? `Unit ${u.unitNumber}` : u.unitNumber}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">{u.title}</h4>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 font-medium line-clamp-1">{u.vietnameseTitle}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Unit Mini Info */}
          <div className="mt-3 p-3.5 bg-blue-50/60 border border-blue-100 rounded-2xl text-xs text-slate-700">
            <p className="font-bold text-blue-950 mb-1">Kiến thức trọng tâm:</p>
            <p>• <strong>Ngữ pháp:</strong> {selectedUnit.grammarFocus.join("; ")}</p>
            <p>• <strong>Phát âm:</strong> {selectedUnit.pronunciationFocus}</p>
          </div>
        </div>

        {/* Section 3: Chọn Mức Độ (Nhận biết, Thông hiểu, Vận dụng, Tổng hợp 3 mức độ) */}
        <div>
          <div className="flex items-center gap-2 text-blue-950 font-black text-base sm:text-lg mb-4 border-b border-blue-50 pb-2">
            <Layers className="w-5 h-5 text-orange-500" />
            <span>3. CHỌN MỨC ĐỘ THỬ THÁCH</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Nhận biết */}
            <div
              id="diff-nhan-biet"
              onClick={() => setDifficulty("nhan_biet")}
              className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                difficulty === "nhan_biet"
                  ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-200 shadow-xs"
                  : "border-slate-200 hover:border-emerald-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Mức độ 1
                </span>
                {difficulty === "nhan_biet" && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              </div>
              <h4 className="font-black text-slate-900 text-sm">🟢 Nhận biết</h4>
              <p className="text-xs text-slate-600 mt-1">
                Phát âm, âm mạnh/yếu, từ vựng cơ bản, cấu trúc thì.
              </p>
            </div>

            {/* Thông hiểu */}
            <div
              id="diff-thong-hieu"
              onClick={() => setDifficulty("thong_hieu")}
              className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                difficulty === "thong_hieu"
                  ? "border-amber-500 bg-amber-50 ring-2 ring-amber-200 shadow-xs"
                  : "border-slate-200 hover:border-amber-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  Mức độ 2
                </span>
                {difficulty === "thong_hieu" && <CheckCircle2 className="w-4 h-4 text-amber-600" />}
              </div>
              <h4 className="font-black text-slate-900 text-sm">🟡 Thông hiểu</h4>
              <p className="text-xs text-slate-600 mt-1">
                Hiểu ngữ cảnh, modal verbs, linking verbs, liên từ kết nối.
              </p>
            </div>

            {/* Vận dụng */}
            <div
              id="diff-van-dung"
              onClick={() => setDifficulty("van_dung")}
              className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                difficulty === "van_dung"
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-200 shadow-xs"
                  : "border-slate-200 hover:border-orange-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800">
                  Mức độ 3
                </span>
                {difficulty === "van_dung" && <CheckCircle2 className="w-4 h-4 text-orange-600" />}
              </div>
              <h4 className="font-black text-slate-900 text-sm">🔴 Vận dụng</h4>
              <p className="text-xs text-slate-600 mt-1">
                Sửa lỗi sai, viết lại câu, câu chẻ, phân từ hoàn thành.
              </p>
            </div>

            {/* Tổng hợp 3 mức độ */}
            <div
              id="diff-tong-hop"
              onClick={() => setDifficulty("tong_hop")}
              className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                difficulty === "tong_hop"
                  ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200 shadow-xs"
                  : "border-slate-200 hover:border-blue-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  Toàn Diện
                </span>
                {difficulty === "tong_hop" && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
              </div>
              <h4 className="font-black text-slate-900 text-sm">🔵 Tổng hợp 3 mức độ</h4>
              <p className="text-xs text-slate-600 mt-1">
                Kết hợp cân bằng cả 3 mức độ theo ma trận đề thi chính thức.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Chọn số lượng câu hỏi (Tối đa 30 câu) & Chế độ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Question Count */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>Số Lượng Câu Hỏi (Tối đa 30 câu):</span>
              </label>
              <span className="text-sm font-black text-blue-700 bg-blue-50 px-3 py-0.5 rounded-xl border border-blue-200">
                {questionCount} câu
              </span>
            </div>

            <input
              id="question-count-slider"
              type="range"
              min="5"
              max="30"
              step="5"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />

            <div className="flex justify-between items-center mt-2">
              {[5, 10, 15, 20, 25, 30].map((num) => (
                <button
                  type="button"
                  key={num}
                  id={`qcount-btn-${num}`}
                  onClick={() => setQuestionCount(num)}
                  className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    questionCount === num
                      ? "bg-orange-500 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Selection */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
              Chế Độ Ôn Luyện:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div
                id="mode-practice"
                onClick={() => setMode("practice")}
                className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                  mode === "practice"
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs sm:text-sm mb-1">
                  <Zap className="w-4 h-4 text-orange-500" />
                  <span>Học tập & Giải thích</span>
                </div>
                <p className="text-[11px] text-slate-500">Xem ngay đáp án & lời giảng chi tiết từng câu.</p>
              </div>

              <div
                id="mode-test"
                onClick={() => setMode("test")}
                className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                  mode === "test"
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs sm:text-sm mb-1">
                  <HelpCircle className="w-4 h-4 text-blue-600" />
                  <span>Thi thử có bấm giờ</span>
                </div>
                <p className="text-[11px] text-slate-500">Làm bài tập trung và nhận Giấy Khen 16:9.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-slate-100">
          <button
            id="start-quiz-submit-btn"
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-700 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white font-black text-base sm:text-lg shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>BẮT ĐẦU ÔN TẬP ({questionCount} CÂU) & NHẬN GIẤY KHEN</span>
          </button>
        </div>
      </form>
    </div>
  );
};
