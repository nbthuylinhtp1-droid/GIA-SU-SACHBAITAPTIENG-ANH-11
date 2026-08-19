import React, { useRef } from "react";
import { Award, ShieldCheck, Star, Sparkles, Printer, Download, X } from "lucide-react";
import { QuizResult } from "../types";

interface Certificate169Props {
  result: QuizResult;
  onClose?: () => void;
  isModal?: boolean;
}

export const Certificate169: React.FC<Certificate169Props> = ({
  result,
  onClose,
  isModal = false,
}) => {
  const { config, scoreTenScale, correctCount, totalQuestions } = result;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  // Exact Rank Logic from User:
  // >= 90%: XUẤT SẮC
  // 80% - 90%: GIỎI
  // 50% - 80%: HOÀN THÀNH TỐT
  // < 50%: HOÀN THÀNH
  let rankTitle = "HOÀN THÀNH";
  let rankSub = "Certificate of Completion";
  let rankColor = "text-blue-700 border-blue-500 bg-blue-50";
  let ribbonBg = "from-blue-600 to-indigo-700";
  let starCount = 2;

  if (percentage >= 90) {
    rankTitle = "XUẤT SẮC";
    rankSub = "Certificate of Outstanding Excellence";
    rankColor = "text-amber-600 border-amber-500 bg-amber-50";
    ribbonBg = "from-amber-500 via-orange-500 to-amber-600";
    starCount = 5;
  } else if (percentage >= 80) {
    rankTitle = "GIỎI";
    rankSub = "Certificate of High Distinction";
    rankColor = "text-orange-600 border-orange-500 bg-orange-50";
    ribbonBg = "from-orange-500 to-amber-600";
    starCount = 4;
  } else if (percentage >= 50) {
    rankTitle = "HOÀN THÀNH TỐT";
    rankSub = "Certificate of Merit";
    rankColor = "text-teal-700 border-teal-500 bg-teal-50";
    ribbonBg = "from-teal-600 to-blue-600";
    starCount = 3;
  }

  const certDate = new Date().toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const handlePrintCert = () => {
    window.print();
  };

  const certificateContent = (
    <div
      id="certificate-print-area"
      className="relative aspect-[16/9] w-full max-w-4xl mx-auto bg-gradient-to-br from-white via-amber-50/20 to-blue-50/30 rounded-3xl p-6 sm:p-10 shadow-2xl border-[8px] border-double border-amber-500/70 overflow-hidden flex flex-col justify-between select-none text-slate-800"
      style={{
        boxShadow: "0 20px 45px -15px rgba(30, 58, 138, 0.25), 0 0 0 1px rgba(217, 119, 6, 0.3)",
      }}
    >
      {/* Decorative Ornate Background Watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] flex items-center justify-center">
        <Award className="w-[500px] h-[500px] text-blue-900" />
      </div>

      {/* Decorative Corner Ornaments */}
      <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-500 rounded-tl-lg" />
      <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-500 rounded-tr-lg" />
      <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-500 rounded-bl-lg" />
      <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-500 rounded-br-lg" />

      {/* Top Header */}
      <div className="text-center relative z-10 space-y-1">
        <div className="flex items-center justify-center gap-2">
          <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-amber-500" />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-blue-900 bg-blue-50 px-3 py-0.5 rounded-full border border-blue-200">
            BỘ SÁCH BÀI TẬP GLOBAL SUCCESS 11
          </span>
          <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h1 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-blue-950 uppercase font-serif">
          GIẤY CHỨNG NHẬN VINH DANH
        </h1>
        <p className="text-[11px] sm:text-xs font-semibold text-amber-700 tracking-wider uppercase">
          {rankSub}
        </p>
      </div>

      {/* Student Body */}
      <div className="text-center my-auto py-2 relative z-10 space-y-2 sm:space-y-3">
        <p className="text-xs sm:text-sm text-slate-600 italic">Chứng nhận học sinh:</p>
        
        {/* Student Name */}
        <div className="inline-block px-6 py-1.5 border-b-2 border-amber-500/80 bg-white/60 backdrop-blur-xs">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-indigo-900 to-orange-700 uppercase tracking-wide">
            {config.studentName || "Học Sinh Ưu Tú"}
          </h2>
        </div>

        <p className="text-xs sm:text-sm font-semibold text-slate-700">
          Lớp: <strong className="text-blue-900">{config.studentClass || "11"}</strong> — Đã hoàn thành xuất sắc bài ôn luyện:
        </p>
        
        <p className="text-xs sm:text-base font-bold text-blue-950 max-w-xl mx-auto line-clamp-1">
          "{result.questions[0]?.unitTitle || "Chương trình Sách Bài Tập Tiếng Anh 11"}"
        </p>

        {/* Stars */}
        <div className="flex items-center justify-center gap-1.5 pt-1">
          {Array.from({ length: starCount }).map((_, i) => (
            <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-amber-400 text-amber-500 drop-shadow-xs animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
          ))}
        </div>

        {/* Rank Badge */}
        <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-1 rounded-full border-2 shadow-xs mt-1 font-black text-xs sm:text-base uppercase tracking-wider ${rankColor}">
          <Sparkles className="w-4 h-4 text-orange-500" />
          <span>DANH HIỆU: {rankTitle} ({percentage}%)</span>
        </div>
      </div>

      {/* Footer: Date & Seal / Signature */}
      <div className="flex items-end justify-between px-2 sm:px-8 relative z-10 pt-2 border-t border-amber-200/60">
        {/* Left: Performance Score details */}
        <div className="text-left text-[10px] sm:text-xs text-slate-600 space-y-0.5">
          <p>
            Điểm số: <strong className="text-blue-900 font-bold text-xs sm:text-sm">{scoreTenScale}/10</strong> ({correctCount}/{totalQuestions} câu đúng)
          </p>
          <p>Ngày cấp: <strong>{certDate}</strong></p>
          <p className="text-[9px] text-slate-400 font-mono">Mã số: GS11-{Date.now().toString().slice(-6)}</p>
        </div>

        {/* Center: Gold Medal Seal */}
        <div className="hidden sm:flex flex-col items-center">
          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${ribbonBg} flex items-center justify-center text-white shadow-lg border-2 border-white ring-2 ring-amber-400`}>
            <Award className="w-8 h-8" />
          </div>
          <span className="text-[9px] font-bold text-amber-800 uppercase mt-0.5 tracking-tighter">
            VERIFIED EXCELLENCE
          </span>
        </div>

        {/* Right: Teacher Signature */}
        <div className="text-center text-[10px] sm:text-xs">
          <p className="text-slate-500 italic mb-1">Giám đốc chuyên môn & Tác giả</p>
          <div className="font-serif italic font-bold text-blue-900 text-xs sm:text-sm my-0.5">
            Nguyễn Bùi Thùy Linh
          </div>
          <strong className="block font-bold text-[10px] sm:text-xs text-blue-950 uppercase">
            ThS. Nhà giáo Ưu tú Nguyễn Bùi Thùy Linh
          </strong>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
        <div className="max-w-4xl w-full space-y-4">
          <div className="flex items-center justify-between text-white px-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <Award className="w-5 h-5 text-amber-400" />
              <span>GIẤY CHỨNG NHẬN THÀNH TÍCH (TỶ LỆ 16:9)</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {certificateContent}

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handlePrintCert}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>In Hoặc Lưu PDF Giấy Khen</span>
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              Đóng Lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {certificateContent}
      <div className="flex justify-center gap-3 print:hidden">
        <button
          onClick={handlePrintCert}
          className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center gap-2 cursor-pointer transition-all"
        >
          <Printer className="w-4 h-4" />
          <span>In / Lưu Giấy Khen 16:9</span>
        </button>
      </div>
    </div>
  );
};
