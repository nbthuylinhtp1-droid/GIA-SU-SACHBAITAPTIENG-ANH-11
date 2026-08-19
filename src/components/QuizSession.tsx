import React, { useState, useEffect } from "react";
import {
  Volume2,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Send,
  Sparkles,
  Bot,
  Award,
  Flame,
} from "lucide-react";
import { Question, QuizConfig, QuizResult, UserAnswer } from "../types";
import { soundFX, triggerCorrectConfetti } from "../utils/audio";

interface QuizSessionProps {
  config: QuizConfig;
  questions: Question[];
  onComplete: (result: QuizResult) => void;
  onExit: () => void;
  onAskAITutor: (question: Question, selectedOpt?: number) => void;
}

export const QuizSession: React.FC<QuizSessionProps> = ({
  config,
  questions,
  onComplete,
  onExit,
  onAskAITutor,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [startTime] = useState(Date.now());
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    const prevAnswer = answers[currentIndex];
    
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));

    const isCorrect = optionIndex === currentQ.correctAnswer;

    // Âm thanh & Tung bông tung hoa
    if (prevAnswer === undefined || prevAnswer !== optionIndex) {
      if (isCorrect) {
        soundFX.playCorrectFanfare();
        triggerCorrectConfetti();
      } else {
        soundFX.playEncouragingSound();
      }
    }
  };

  const handleSpeak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmitQuiz = () => {
    const userAnswers: UserAnswer[] = questions.map((q, idx) => {
      const selected = answers[idx] !== undefined ? answers[idx] : -1;
      return {
        questionId: q.id,
        selectedOption: selected,
        isCorrect: selected === q.correctAnswer,
      };
    });

    const correctCount = userAnswers.filter((a) => a.isCorrect).length;
    const scoreTenScale = Number(((correctCount / questions.length) * 10).toFixed(1));

    const levelStats = {
      nhan_biet: { total: 0, correct: 0 },
      thong_hieu: { total: 0, correct: 0 },
      van_dung: { total: 0, correct: 0 },
    };

    const categoryStats: any = {
      Pronunciation: { total: 0, correct: 0 },
      Vocabulary: { total: 0, correct: 0 },
      Grammar: { total: 0, correct: 0 },
      Reading: { total: 0, correct: 0 },
      Speaking: { total: 0, correct: 0 },
      Writing: { total: 0, correct: 0 },
    };

    questions.forEach((q, idx) => {
      const ans = userAnswers[idx];
      if (levelStats[q.level]) {
        levelStats[q.level].total += 1;
        if (ans.isCorrect) levelStats[q.level].correct += 1;
      }
      if (categoryStats[q.category]) {
        categoryStats[q.category].total += 1;
        if (ans.isCorrect) categoryStats[q.category].correct += 1;
      }
    });

    const result: QuizResult = {
      config,
      startTime,
      endTime: Date.now(),
      totalQuestions: questions.length,
      correctCount,
      scoreTenScale,
      answers: userAnswers,
      questions,
      levelStats,
      categoryStats,
    };

    onComplete(result);
  };

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "nhan_biet":
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">🟢 Nhận biết</span>;
      case "thong_hieu":
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">🟡 Thông hiểu</span>;
      case "van_dung":
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-200">🔴 Vận dụng</span>;
      default:
        return null;
    }
  };

  const isCurrentAnswered = answers[currentIndex] !== undefined;
  const currentSelected = answers[currentIndex];
  const isCurrentCorrect = currentSelected === currentQ?.correctAnswer;

  return (
    <div className="max-w-5xl mx-auto py-4 px-4 sm:px-6">
      {/* Top Session Bar (Blue & Orange theme) */}
      <div className="bg-white border-2 border-blue-100 rounded-2xl p-4 shadow-sm mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="text-xs font-bold px-3.5 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
          >
            ← Thoát
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">{config.studentName}</span>
              <span className="text-xs text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                Lớp {config.studentClass}
              </span>
            </div>
            <p className="text-xs text-blue-700 font-semibold">{currentQ?.unitTitle}</p>
          </div>
        </div>

        {/* Timer & Status */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl text-xs font-bold text-blue-900">
            <Clock className="w-4 h-4 text-orange-500 animate-spin" />
            <span>Thời gian: {formatTimer(timeElapsed)}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <span>Tiến độ:</span>
            <span className="text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
              {answeredCount}/{questions.length}
            </span>
          </div>

          <button
            id="submit-quiz-top-btn"
            onClick={handleSubmitQuiz}
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-orange-200 flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Nộp Bài & Nhận Chứng Nhận</span>
          </button>
        </div>
      </div>

      {/* Progress Bar (Blue to Orange Gradient) */}
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-6 border border-slate-200">
        <div
          className="bg-gradient-to-r from-blue-500 via-indigo-500 to-orange-500 h-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Grid: Question Card & Question Navigation Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left 3 cols: Question & Options */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border-2 border-blue-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            {/* Question Header */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-extrabold text-blue-700 bg-blue-50 px-3 py-1 rounded-xl border border-blue-200">
                  Câu {currentIndex + 1} / {questions.length}
                </span>
                {getLevelBadge(currentQ.level)}
                <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                  {currentQ.category}
                </span>
              </div>

              {/* TTS Button */}
              <button
                id="speak-question-btn"
                onClick={() => handleSpeak(currentQ.audioText || currentQ.question)}
                title="Phát âm tiếng Anh chuẩn"
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isSpeaking
                    ? "bg-orange-100 border-orange-300 text-orange-700 animate-pulse ring-2 ring-orange-200"
                    : "border-blue-200 text-blue-700 hover:bg-blue-50"
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Context (if any) */}
            {currentQ.context && (
              <div className="p-4 mb-4 rounded-2xl bg-blue-50/50 border border-blue-100 text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                <strong className="text-blue-900">Đoạn văn / Ngữ cảnh:</strong> {currentQ.context}
              </div>
            )}

            {/* Question Text */}
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed mb-6">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((option, optIdx) => {
                const isSelected = currentSelected === optIdx;
                const isCorrectOpt = optIdx === currentQ.correctAnswer;
                const showInstant = isCurrentAnswered;

                let optStyle = "border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 bg-white text-slate-800";

                if (showInstant) {
                  if (isCorrectOpt) {
                    optStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-300 font-semibold shadow-xs";
                  } else if (isSelected && !isCorrectOpt) {
                    optStyle = "border-rose-400 bg-rose-50 text-rose-950 ring-2 ring-rose-200";
                  } else {
                    optStyle = "border-slate-200 opacity-60 bg-slate-50 text-slate-600";
                  }
                } else if (isSelected) {
                  optStyle = "border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-200 font-semibold";
                }

                const letter = String.fromCharCode(65 + optIdx);

                return (
                  <button
                    key={optIdx}
                    id={`opt-btn-${currentIndex}-${optIdx}`}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${optStyle}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                        showInstant && isCorrectOpt
                          ? "bg-emerald-600 text-white shadow-xs"
                          : showInstant && isSelected && !isCorrectOpt
                          ? "bg-rose-600 text-white"
                          : isSelected
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm font-medium leading-relaxed pt-1">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Instant Explanation Feedback */}
            {isCurrentAnswered && (
              <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-50/80 to-amber-50/60 border border-blue-100 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    {isCurrentCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Chính xác tuyệt vời! 🎉
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-800 bg-orange-100 px-3 py-1 rounded-full border border-orange-300">
                        <XCircle className="w-3.5 h-3.5 text-orange-600" /> Chưa chính xác — Hãy cố lên nhé! 💪
                      </span>
                    )}
                    <span className="text-xs font-bold text-slate-700">
                      Đáp án đúng: <strong>{String.fromCharCode(65 + currentQ.correctAnswer)}. {currentQ.options[currentQ.correctAnswer]}</strong>
                    </span>
                  </div>

                  <button
                    id="ask-tutor-single-btn"
                    onClick={() => onAskAITutor(currentQ, currentSelected)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-white hover:bg-blue-50 px-3.5 py-1.5 rounded-xl border border-blue-200 shadow-2xs transition-all cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5 text-orange-500" />
                    <span>Cô Thùy Linh phân tích</span>
                  </button>
                </div>

                <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <p className="font-bold text-blue-950 mb-1">💡 Lời giải thích từ Sách bài tập:</p>
                  <p>{currentQ.explanation}</p>
                  {currentQ.ruleSummary && (
                    <p className="mt-2 p-2.5 bg-white/90 rounded-xl text-slate-800 border border-blue-100 font-medium">
                      📌 <strong>Quy tắc cần nhớ:</strong> {currentQ.ruleSummary}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Nav buttons */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Câu Trước</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  id="next-question-btn"
                  onClick={() => setCurrentIndex((p) => Math.min(questions.length - 1, p + 1))}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white transition-all shadow-md shadow-blue-200 flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>Câu Tiếp Theo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  id="finish-quiz-btn"
                  onClick={handleSubmitQuiz}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-xs font-black text-white transition-all shadow-lg shadow-orange-200 flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Award className="w-4 h-4" />
                  <span>Hoàn Thành & Nhận Chứng Nhận</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 col: Question Navigator Palette */}
        <div className="space-y-4">
          <div className="bg-white border-2 border-blue-100 rounded-3xl p-5 shadow-sm">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Bảng Câu Hỏi</span>
              <span className="text-[11px] text-blue-700 font-bold">
                ({answeredCount}/{questions.length})
              </span>
            </h4>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, idx) => {
                const isAnswered = answers[idx] !== undefined;
                const isCurrent = idx === currentIndex;
                const isCorrect = answers[idx] === questions[idx].correctAnswer;

                let btnBg = "bg-slate-100 text-slate-600 hover:bg-blue-50";

                if (isAnswered) {
                  btnBg = isCorrect
                    ? "bg-emerald-500 text-white font-black shadow-xs"
                    : "bg-orange-500 text-white font-black shadow-xs";
                }

                if (isCurrent) {
                  btnBg += " ring-2 ring-blue-600 ring-offset-2";
                }

                return (
                  <button
                    key={idx}
                    id={`nav-q-${idx}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-xl text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${btnBg}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-emerald-500 inline-block" />
                <span>Đúng</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-orange-500 inline-block" />
                <span>Sai</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-slate-100 border border-slate-300 inline-block" />
                <span>Chưa làm</span>
              </div>
            </div>

            <button
              id="finish-quiz-palette-btn"
              onClick={handleSubmitQuiz}
              className="w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Nộp Bài & Xem Giấy Khen</span>
            </button>
          </div>

          {/* Teacher Inspiration Card */}
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-orange-50 border border-blue-200 rounded-3xl p-4 text-xs text-slate-700">
            <div className="flex items-center gap-2 text-blue-950 font-bold mb-1.5">
              <Award className="w-4 h-4 text-orange-500" />
              <span>ThS. NGƯT Nguyễn Bùi Thùy Linh:</span>
            </div>
            <p className="leading-relaxed text-slate-600">
              "Hãy tự tin làm bài nhé các em! Mỗi câu trả lời đúng sẽ giúp em tích lũy điểm số để nhận Giấy Chứng Nhận Vinh Danh 16:9 ở cuối bài!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
