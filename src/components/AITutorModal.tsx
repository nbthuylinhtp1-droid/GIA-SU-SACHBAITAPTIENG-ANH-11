import React, { useEffect, useState } from "react";
import { Bot, X, Sparkles, Loader2, Award } from "lucide-react";
import { Question } from "../types";

interface AITutorModalProps {
  question: Question | null;
  selectedOption?: number;
  studentName?: string;
  onClose: () => void;
}

export const AITutorModal: React.FC<AITutorModalProps> = ({
  question,
  selectedOption,
  studentName,
  onClose,
}) => {
  const [loading, setLoading] = useState(true);
  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    if (!question) return;
    setLoading(true);

    const userAnsText =
      selectedOption !== undefined && selectedOption >= 0
        ? question.options[selectedOption]
        : "Chưa chọn";
    const correctAnsText = question.options[question.correctAnswer];

    fetch("/api/tutor/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: question.question,
        options: question.options,
        userAnswer: userAnsText,
        correctAnswer: correctAnsText,
        explanation: question.explanation,
        unitTitle: question.unitTitle,
        studentName: studentName || "học sinh",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setExplanation(data.answer || question.explanation);
      })
      .catch(() => {
        setExplanation(question.explanation);
      })
      .finally(() => setLoading(false));
  }, [question, selectedOption, studentName]);

  if (!question) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-700 to-blue-800 p-4 sm:p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">Gia Sư ThS. NGƯT Nguyễn Bùi Thùy Linh</h3>
              <p className="text-xs text-blue-100">{question.unitTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-all text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
            <p className="font-bold text-slate-900 mb-1">Câu hỏi:</p>
            <p>{question.question}</p>
          </div>

          <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl space-y-3">
            <div className="flex items-center gap-1.5 font-bold text-indigo-950">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Phân Tích & Hướng Dẫn Chi Tiết:</span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-8 text-indigo-600 space-y-2">
                <Loader2 className="w-7 h-7 animate-spin" />
                <span className="text-xs text-slate-500 font-medium">Cô Thùy Linh đang phân tích câu hỏi cho em...</span>
              </div>
            ) : (
              <div className="whitespace-pre-wrap leading-relaxed text-slate-800">
                {explanation}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all cursor-pointer"
          >
            Đã Hiểu Bài
          </button>
        </div>
      </div>
    </div>
  );
};
