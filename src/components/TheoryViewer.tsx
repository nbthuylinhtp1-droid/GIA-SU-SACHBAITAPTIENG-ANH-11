import React, { useState } from "react";
import { BookOpen, Check, Copy, Volume2, Sparkles } from "lucide-react";
import { UNITS_DATA } from "../data/units";

export const TheoryViewer: React.FC = () => {
  const [selectedUnitId, setSelectedUnitId] = useState<string>("unit-1");
  const [copied, setCopied] = useState(false);

  const unit = UNITS_DATA.find((u) => u.id === selectedUnitId) || UNITS_DATA[1];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-md">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-amber-300" />
          <h2 className="text-xl sm:text-2xl font-bold">Cẩm Nang Lý Thuyết & Từ Vựng Trọng Tâm</h2>
        </div>
        <p className="text-xs sm:text-sm text-blue-100">
          Hệ thống hóa toàn bộ ngữ pháp, từ vựng và quy tắc phát âm của 10 Unit Sách bài tập Global Success 11.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Unit Selector */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2 max-h-[600px] overflow-y-auto">
          <h3 className="text-xs font-bold text-slate-500 uppercase px-2 mb-2">Danh Sách Bài Học</h3>
          {UNITS_DATA.filter((u) => u.id !== "all").map((u) => (
            <button
              key={u.id}
              onClick={() => setSelectedUnitId(u.id)}
              className={`w-full text-left p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedUnitId === u.id
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "hover:bg-slate-100 text-slate-700"
              }`}
            >
              <div className="font-bold">{u.title}</div>
              <div className={`text-[11px] font-normal ${selectedUnitId === u.id ? "text-indigo-100" : "text-slate-500"}`}>
                {u.vietnameseTitle}
              </div>
            </button>
          ))}
        </div>

        {/* Content Viewer */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-start justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                {typeof unit.unitNumber === "number" ? `Unit ${unit.unitNumber}` : unit.unitNumber}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">{unit.title}</h3>
              <p className="text-xs text-slate-500">{unit.vietnameseTitle}</p>
            </div>
            <button
              onClick={() => handleCopy(`${unit.title}\n- Ngữ pháp: ${unit.grammarFocus.join("\n")}\n- Từ vựng: ${unit.vocabFocus.join("\n")}`)}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Đã sao chép" : "Sao chép"}</span>
            </button>
          </div>

          {/* Grammar Focus */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>1. Trọng Tâm Ngữ Pháp (Grammar Points):</span>
            </h4>
            <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-xl space-y-2 text-xs sm:text-sm text-slate-800">
              {unit.grammarFocus.map((g, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  <span className="leading-relaxed font-medium">{g}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pronunciation */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
              2. Trọng Tâm Phát Âm & Ngữ Điệu (Pronunciation):
            </h4>
            <div className="p-4 bg-amber-50/60 border border-amber-100 rounded-xl text-xs sm:text-sm text-slate-800 font-medium leading-relaxed flex items-center justify-between">
              <span>{unit.pronunciationFocus}</span>
              <button
                onClick={() => handleSpeak(unit.pronunciationFocus)}
                className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-800 hover:bg-amber-100 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Vocabulary Focus */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
              3. Từ Vựng Trọng Tâm (Key Vocabulary):
            </h4>
            <div className="p-4 bg-emerald-50/60 border border-emerald-100 rounded-xl space-y-2 text-xs sm:text-sm text-slate-800">
              {unit.vocabFocus.map((v, idx) => (
                <div key={idx} className="leading-relaxed font-medium text-slate-700">
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
