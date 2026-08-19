import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { QuizSetup } from "./components/QuizSetup";
import { QuizSession } from "./components/QuizSession";
import { QuizResultView } from "./components/QuizResultView";
import { TheoryViewer } from "./components/TheoryViewer";
import { AITutorChat } from "./components/AITutorChat";
import { AITutorModal } from "./components/AITutorModal";
import { Certificate169 } from "./components/Certificate169";
import { QUESTIONS_DATABASE } from "./data/questions";
import { Question, QuizConfig, QuizResult } from "./types";
import { Award, Clock, Sparkles, BookOpen, Trash2, Eye, ShieldCheck, Heart } from "lucide-react";

export function App() {
  const [activeTab, setActiveTab] = useState<"quiz" | "theory" | "tutor" | "history">("quiz");
  const [quizState, setQuizState] = useState<"setup" | "active" | "result">("setup");
  const [currentConfig, setCurrentConfig] = useState<QuizConfig | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentResult, setCurrentResult] = useState<QuizResult | null>(null);
  const [history, setHistory] = useState<QuizResult[]>([]);

  // Tutor modal state
  const [modalQuestion, setModalQuestion] = useState<{
    question: Question;
    selectedOpt?: number;
  } | null>(null);

  // Certificate modal for history view
  const [viewCertResult, setViewCertResult] = useState<QuizResult | null>(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("giasu_tienganh11_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const saveResultToHistory = (result: QuizResult) => {
    const updated = [result, ...history].slice(0, 20);
    setHistory(updated);
    try {
      localStorage.setItem("giasu_tienganh11_history", JSON.stringify(updated));
    } catch (e) {
      // ignore
    }
  };

  const handleStartQuiz = (config: QuizConfig) => {
    let pool = [...QUESTIONS_DATABASE];

    // Filter by Unit
    if (config.unitId !== "all") {
      pool = pool.filter((q) => q.unitId === config.unitId);
    }

    // Filter by Difficulty
    if (config.difficulty !== "tong_hop") {
      const filteredByDiff = pool.filter((q) => q.level === config.difficulty);
      if (filteredByDiff.length > 0) {
        pool = filteredByDiff;
      }
    }

    // Shuffle pool
    const shuffled = pool.sort(() => 0.5 - Math.random());
    // Slice to requested count
    const selected = shuffled.slice(0, config.questionCount);

    // Fallback if not enough questions in specific filter
    const finalQuestions = selected.length > 0 ? selected : pool.slice(0, config.questionCount);

    setCurrentConfig(config);
    setActiveQuestions(finalQuestions);
    setQuizState("active");
  };

  const handleCompleteQuiz = (result: QuizResult) => {
    setCurrentResult(result);
    setQuizState("result");
    saveResultToHistory(result);
  };

  const handleRetake = () => {
    if (currentConfig) {
      handleStartQuiz(currentConfig);
    } else {
      setQuizState("setup");
    }
  };

  const handleNewQuiz = () => {
    setQuizState("setup");
    setCurrentResult(null);
  };

  const handleClearHistory = () => {
    if (confirm("Em có chắc chắn muốn xóa toàn bộ lịch sử làm bài không?")) {
      setHistory([]);
      try {
        localStorage.removeItem("giasu_tienganh11_history");
      } catch (e) {
        // ignore
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Header with Blue & Orange branding */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === "quiz" && quizState === "active") {
            // keep state
          }
        }}
        studentName={currentConfig?.studentName}
        studentClass={currentConfig?.studentClass}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-12">
        {activeTab === "quiz" && (
          <>
            {quizState === "setup" && (
              <QuizSetup
                onStartQuiz={handleStartQuiz}
                initialConfig={currentConfig || undefined}
              />
            )}

            {quizState === "active" && currentConfig && (
              <QuizSession
                config={currentConfig}
                questions={activeQuestions}
                onComplete={handleCompleteQuiz}
                onExit={() => setQuizState("setup")}
                onAskAITutor={(question, opt) => setModalQuestion({ question, selectedOpt: opt })}
              />
            )}

            {quizState === "result" && currentResult && (
              <QuizResultView
                result={currentResult}
                onRetake={handleRetake}
                onNewQuiz={handleNewQuiz}
                onAskAITutor={(question, opt) => setModalQuestion({ question, selectedOpt: opt })}
              />
            )}
          </>
        )}

        {activeTab === "theory" && <TheoryViewer />}

        {activeTab === "tutor" && (
          <AITutorChat
            studentName={currentConfig?.studentName}
            studentClass={currentConfig?.studentClass}
          />
        )}

        {activeTab === "history" && (
          <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-blue-950 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-orange-500" />
                  <span>Lịch Sử Bài Làm & Giấy Chứng Nhận</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lưu trữ kết quả các bài ôn tập để theo dõi sự tiến bộ của em
                </p>
              </div>

              {history.length > 0 && (
                <button
                  onClick={handleClearHistory}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Xóa lịch sử</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center space-y-4">
                <Award className="w-12 h-12 text-orange-400 mx-auto opacity-70" />
                <h3 className="text-base font-bold text-slate-800">Chưa có bài ôn tập nào được lưu</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Hãy bắt đầu làm bài luyện tập ngay bây giờ để nhận điểm số và Giấy Chứng Nhận vinh danh 16:9 nhé!
                </p>
                <button
                  onClick={() => {
                    setActiveTab("quiz");
                    setQuizState("setup");
                  }}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  Bắt Đầu Bài Làm Ngay
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((h, idx) => {
                  const pct = Math.round((h.correctCount / h.totalQuestions) * 100);
                  let badge = "bg-blue-100 text-blue-800";
                  let rank = "HOÀN THÀNH";

                  if (pct >= 90) {
                    badge = "bg-amber-100 text-amber-900 border-amber-300";
                    rank = "XUẤT SẮC";
                  } else if (pct >= 80) {
                    badge = "bg-orange-100 text-orange-900 border-orange-300";
                    rank = "GIỎI";
                  } else if (pct >= 50) {
                    badge = "bg-teal-100 text-teal-900 border-teal-300";
                    rank = "HOÀN THÀNH TỐT";
                  }

                  const dateStr = new Date(h.endTime).toLocaleDateString("vi-VN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    day: "2-digit",
                    month: "2-digit",
                  });

                  return (
                    <div
                      key={idx}
                      className="bg-white border-2 border-blue-50 hover:border-blue-200 rounded-2xl p-4 sm:p-5 shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${badge}`}>
                            {rank} ({pct}%)
                          </span>
                          <span className="text-xs font-bold text-blue-900">
                            {h.config.studentName} (Lớp {h.config.studentClass})
                          </span>
                          <span className="text-[11px] text-slate-400">• {dateStr}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-700">
                          {h.questions[0]?.unitTitle || "Bài ôn tập Sách bài tập 11"}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Đúng {h.correctCount}/{h.totalQuestions} câu — Điểm: <strong>{h.scoreTenScale}/10</strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => setViewCertResult(h)}
                          className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-xs border border-orange-200 flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Award className="w-4 h-4 text-orange-500" />
                          <span>Xem Giấy Khen 16:9</span>
                        </button>

                        <button
                          onClick={() => {
                            setCurrentResult(h);
                            setQuizState("result");
                            setActiveTab("quiz");
                          }}
                          className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Chi Tiết</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* AI Tutor Deep-Dive Modal */}
      {modalQuestion && (
        <AITutorModal
          question={modalQuestion.question}
          selectedOption={modalQuestion.selectedOpt}
          studentName={currentConfig?.studentName}
          onClose={() => setModalQuestion(null)}
        />
      )}

      {/* Certificate Modal from History View */}
      {viewCertResult && (
        <Certificate169
          result={viewCertResult}
          isModal={true}
          onClose={() => setViewCertResult(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-bold text-blue-950 uppercase">
            Ứng Dụng Gia Sư Sách Bài Tập Tiếng Anh Lớp 11 — Global Success
          </p>
          <p className="text-slate-600 font-medium">
            Tác giả & Chủ biên: <strong className="text-blue-900">ThS. Nhà giáo Ưu tú NGUYỄN BÙI THÙY LINH</strong>
          </p>
          <p className="text-[11px] text-slate-400 pt-1">
            Thiết kế chuyên biệt phục vụ học sinh lớp 11 ôn tập, củng cố ngữ pháp, từ vựng và tự tin đạt điểm cao trong các kỳ thi.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
