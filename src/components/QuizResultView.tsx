import React, { useEffect, useState } from "react";
import {
  Award,
  CheckCircle,
  XCircle,
  Clock,
  RotateCcw,
  Printer,
  BookOpen,
  Bot,
  Sparkles,
  TrendingUp,
  Maximize2,
} from "lucide-react";
import { Question, QuizResult } from "../types";
import { Certificate169 } from "./Certificate169";
import { triggerGrandCertificateConfetti, soundFX } from "../utils/audio";

interface QuizResultViewProps {
  result: QuizResult;
  onRetake: () => void;
  onNewQuiz: () => void;
  onAskAITutor: (question: Question, selectedOpt?: number) => void;
}

export const QuizResultView: React.FC<QuizResultViewProps> = ({
  result,
  onRetake,
  onNewQuiz,
  onAskAITutor,
}) => {
  const [showFullCertModal, setShowFullCertModal] = useState(false);
  const { config, scoreTenScale, correctCount, totalQuestions, startTime, endTime, levelStats } = result;

  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const durationSecs = Math.round((endTime - startTime) / 1000);
  const mins = Math.floor(durationSecs / 60);
  const secs = durationSecs % 60;
  const timeFormatted = `${mins} phút ${secs} giây`;

  // Play grand celebration fanfare & confetti on mount
  useEffect(() => {
    triggerGrandCertificateConfetti();
    if (percentage >= 50) {
      soundFX.playCorrectFanfare();
    }
  }, [percentage]);

  // Exact 4-tier logic from user:
  // >= 90%: XUẤT SẮC
  // 80% - 90%: GIỎI
  // 50% - 80%: HOÀN THÀNH TỐT
  // < 50%: HOÀN THÀNH
  const getTierInfo = (pct: number) => {
    if (pct >= 90) {
      return {
        rank: "XUẤT SẮC",
        colorBadge: "bg-amber-100 text-amber-900 border-amber-300",
        teacherMsg:
          "Cô Thùy Linh nhiệt liệt biểu dương thành tích Xuất Sắc của em! Em đã làm chủ toàn diện các kiến thức trọng tâm trong Sách bài tập Tiếng Anh 11. Em xứng đáng nhận Giấy Chứng Nhận Hạng Kim Cương này!",
      };
    } else if (pct >= 80) {
      return {
        rank: "GIỎI",
        colorBadge: "bg-orange-100 text-orange-900 border-orange-300",
        teacherMsg:
          "Chúc mừng em đã đạt danh hiệu Giỏi! Em có kỹ năng làm bài rất tốt và nắm chắc nền tảng. Hãy rà soát lại vài câu vận dụng nâng cao để bứt phá lên mức Xuất Sắc 100% nhé!",
      };
    } else if (pct >= 50) {
      return {
        rank: "HOÀN THÀNH TỐT",
        colorBadge: "bg-blue-100 text-blue-900 border-blue-300",
        teacherMsg:
          "Em đã hoàn thành tốt bài ôn tập! Hãy đọc lại các phần giải thích chi tiết bên dưới và hỏi Cô Thùy Linh AI những điểm ngữ pháp em còn phân vân để đạt điểm cao hơn ở lần sau nhé!",
      };
    } else {
      return {
        rank: "HOÀN THÀNH",
        colorBadge: "bg-slate-100 text-slate-900 border-slate-300",
        teacherMsg:
          "Em đã hoàn thành bài làm. Hãy tiếp tục kiên trì ôn tập, xem lại phần 'Tra Cứu Lý Thuyết' và làm lại bài kiểm tra để nâng cao thành tích nhé!",
      };
    }
  };

  const tier = getTierInfo(percentage);

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 space-y-8">
      {/* 16:9 Official Certificate Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-orange-500" />
            <h2 className="text-lg sm:text-xl font-black text-blue-950 uppercase tracking-tight">
              GIẤY CHỨNG NHẬN VINH DANH (TỶ LỆ 16:9)
            </h2>
          </div>
          <button
            id="expand-cert-btn"
            onClick={() => setShowFullCertModal(true)}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200 transition-all cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Xem Toàn Màn Hình</span>
          </button>
        </div>

        {/* The 16:9 Certificate Card */}
        <Certificate169 result={result} />
      </div>

      {/* Fullscreen Certificate Modal */}
      {showFullCertModal && (
        <Certificate169
          result={result}
          isModal={true}
          onClose={() => setShowFullCertModal(false)}
        />
      )}

      {/* Summary Score Card */}
      <div className="bg-white border-2 border-blue-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-blue-700 via-indigo-700 to-orange-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
          <div className="text-center sm:text-left space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 border border-white/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>KẾT QUẢ ĐÁNH GIÁ NĂNG LỰC</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              XẾP LOẠI: {tier.rank} ({percentage}%)
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm">
              Học sinh: <strong>{config.studentName}</strong> (Lớp {config.studentClass}) — Thời gian làm bài: <strong>{timeFormatted}</strong>
            </p>
          </div>

          <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/30 flex flex-col items-center justify-center shrink-0">
            <span className="text-4xl font-black text-amber-300">{scoreTenScale}</span>
            <span className="text-xs font-bold text-white/90">/ 10 ĐIỂM</span>
          </div>
        </div>

        {/* Teacher Evaluation Box */}
        <div className="p-5 rounded-2xl bg-orange-50 border border-orange-200">
          <div className="flex items-center gap-2 text-orange-950 font-bold text-sm mb-1.5">
            <Award className="w-5 h-5 text-orange-600" />
            <span>Lời nhận xét của ThS. NGƯT Nguyễn Bùi Thùy Linh:</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
            "{tier.teacherMsg}"
          </p>
        </div>

        {/* 3 Difficulty Level Breakdown */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span>Kết quả theo 3 Mức Độ:</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Nhận biết */}
            <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-2xl">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-emerald-800">🟢 Nhận biết</span>
                <span className="text-slate-900">
                  {levelStats.nhan_biet.correct}/{levelStats.nhan_biet.total} câu
                </span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{
                    width: `${
                      levelStats.nhan_biet.total > 0
                        ? Math.round((levelStats.nhan_biet.correct / levelStats.nhan_biet.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Thông hiểu */}
            <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-2xl">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-amber-800">🟡 Thông hiểu</span>
                <span className="text-slate-900">
                  {levelStats.thong_hieu.correct}/{levelStats.thong_hieu.total} câu
                </span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{
                    width: `${
                      levelStats.thong_hieu.total > 0
                        ? Math.round((levelStats.thong_hieu.correct / levelStats.thong_hieu.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Vận dụng */}
            <div className="p-4 bg-orange-50/50 border border-orange-200 rounded-2xl">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-orange-800">🔴 Vận dụng</span>
                <span className="text-slate-900">
                  {levelStats.van_dung.correct}/{levelStats.van_dung.total} câu
                </span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-orange-500 h-full transition-all duration-500"
                  style={{
                    width: `${
                      levelStats.van_dung.total > 0
                        ? Math.round((levelStats.van_dung.correct / levelStats.van_dung.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-100">
          <button
            id="retake-btn-bottom"
            onClick={onRetake}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-blue-200 transition-all cursor-pointer active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm Lại Đề Này</span>
          </button>

          <button
            id="new-quiz-btn-bottom"
            onClick={onNewQuiz}
            className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-orange-200 transition-all cursor-pointer active:scale-95"
          >
            <BookOpen className="w-4 h-4" />
            <span>Chọn Bài Học Khác</span>
          </button>
        </div>
      </div>

      {/* Detailed Review of All Questions */}
      <div className="bg-white border-2 border-blue-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span>Xem Lại Chi Tiết Toàn Bộ {result.questions.length} Câu Hỏi & Lời Giải</span>
          </h3>
          <span className="text-xs text-blue-700 font-semibold">Đúng {correctCount}/{totalQuestions} câu</span>
        </div>

        <div className="space-y-6">
          {result.questions.map((q, idx) => {
            const userAns = result.answers[idx];
            const isCorrect = userAns?.isCorrect;
            const selectedOpt = userAns?.selectedOption;

            return (
              <div
                key={q.id}
                id={`review-card-${q.id}`}
                className={`p-5 rounded-2xl border-2 transition-all ${
                  isCorrect ? "border-emerald-200 bg-emerald-50/20" : "border-orange-200 bg-orange-50/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-900 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md">
                      Câu {idx + 1}
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle className="w-3.5 h-3.5" /> Đúng
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 bg-orange-100 px-2.5 py-0.5 rounded-full border border-orange-200">
                        <XCircle className="w-3.5 h-3.5" /> Sai
                      </span>
                    )}
                    <span className="text-xs text-slate-600 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">
                      {q.category}
                    </span>
                  </div>

                  <button
                    id={`review-ask-tutor-${q.id}`}
                    onClick={() => onAskAITutor(q, selectedOpt)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 bg-white hover:bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl shadow-2xs transition-all cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5 text-orange-500" />
                    <span>Cô Thùy Linh phân tích</span>
                  </button>
                </div>

                {q.context && (
                  <p className="text-xs text-slate-600 italic bg-white p-3 rounded-xl border border-slate-200 mb-3">
                    {q.context}
                  </p>
                )}

                <p className="text-sm font-bold text-slate-900 mb-3 leading-relaxed">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {q.options.map((opt, optIdx) => {
                    const isUserChoice = selectedOpt === optIdx;
                    const isRightChoice = q.correctAnswer === optIdx;

                    let optBg = "bg-white border-slate-200 text-slate-700";
                    if (isRightChoice) {
                      optBg = "bg-emerald-100 border-emerald-400 text-emerald-950 font-bold ring-1 ring-emerald-300";
                    } else if (isUserChoice && !isRightChoice) {
                      optBg = "bg-orange-100 border-orange-300 text-orange-950 line-through ring-1 ring-orange-200";
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${optBg}`}
                      >
                        <span className="font-bold shrink-0">{String.fromCharCode(65 + optIdx)}.</span>
                        <span className="leading-snug">{opt}</span>
                        {isRightChoice && <span className="ml-auto text-[10px] font-bold text-emerald-700">✓ ĐÁP ÁN ĐÚNG</span>}
                        {isUserChoice && !isRightChoice && <span className="ml-auto text-[10px] font-bold text-orange-700">✗ Em đã chọn</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 space-y-1.5">
                  <p className="font-bold text-blue-950 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                    <span>Giải thích chi tiết:</span>
                  </p>
                  <p className="leading-relaxed">{q.explanation}</p>
                  {q.ruleSummary && (
                    <p className="text-blue-900 font-semibold pt-1 border-t border-slate-100">
                      📌 <strong>Quy tắc cần nhớ:</strong> {q.ruleSummary}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
