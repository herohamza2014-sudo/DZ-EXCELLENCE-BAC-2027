import React, { useState } from 'react';
import { 
  CheckSquare, Search, Filter, CheckCircle2, ChevronDown, 
  HelpCircle, Eye, Printer, Award, Calculator, Zap, Sparkles, BookOpen
} from 'lucide-react';
import { exercises50Vault } from '../data/exercisesData';
import { DifficultyLevel, ExerciseItem, SubjectType } from '../types';

interface ExerciseBrowserProps {
  onOpenCheckout: (packageName?: string) => void;
}

export const ExerciseBrowser: React.FC<ExerciseBrowserProps> = ({ onOpenCheckout }) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectType | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedExId, setExpandedExId] = useState<string | null>('ex-m-01');
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({ 'ex-m-01': true });

  const toggleComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedExercises(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredExercises = exercises50Vault.filter(ex => {
    const matchesSubject = selectedSubject === 'all' || ex.subject === selectedSubject;
    const matchesLevel = selectedLevel === 'all' || ex.level === selectedLevel;
    const matchesSearch = 
      ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.statement.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSubject && matchesLevel && matchesSearch;
  });

  const levelBadge = (level: DifficultyLevel) => {
    switch (level) {
      case 'easy':
        return <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded text-[11px] font-bold">سهل (Easy)</span>;
      case 'medium':
        return <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[11px] font-bold">متوسط (Medium)</span>;
      case 'bac':
        return <span className="bg-teal-500/10 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded text-[11px] font-bold">مستوى البكالوريا (Bac)</span>;
      case 'advanced':
        return <span className="bg-purple-500/10 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded text-[11px] font-bold">تحدي متقدم (Advanced)</span>;
    }
  };

  const handlePrint = (ex: ExerciseItem) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html dir="rtl" lang="ar">
        <head>
          <title>${ex.code} - أكاديمية التميز والنجاح</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 20px; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #10b981; padding-bottom: 10px; margin-bottom: 20px; }
            .title { font-size: 20px; font-weight: bold; color: #0f172a; }
            .code { font-size: 14px; color: #059669; font-weight: bold; }
            .section { margin-bottom: 15px; padding: 12px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; }
            .step-title { font-weight: bold; color: #1e293b; margin-top: 10px; }
            .formula { font-family: monospace; background: #0f172a; color: #f59e0b; padding: 8px; border-radius: 6px; direction: ltr; text-align: center; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="code">${ex.code} - ${ex.chapterTitle}</div>
            <div class="title">${ex.title}</div>
            <div style="font-size: 12px; color: #64748b;">أكاديمية التميز والنجاح في البكالوريا 2027 DZ - الواتساب: 0656341707</div>
          </div>
          <div class="section">
            <strong>نص التمرين:</strong>
            <p>${ex.statement}</p>
          </div>
          <div class="section">
            <strong>الحل النموذجي المنهجي:</strong>
            ${ex.stepByStepSolution.map(s => `
              <div class="step-title">الخطوة ${s.step}: ${s.title}</div>
              <p>${s.explanation}</p>
              ${s.formula ? `<div class="formula">${s.formula}</div>` : ''}
            `).join('')}
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Title Header */}
        <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
                <CheckSquare className="w-3.5 h-3.5" />
                <span>حقيبة 50 تمرينًا محوريًا أصليًا</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white">
                50 Exercices Incontournables - Bac 2027
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                تمارين أصلية مصممة لبناء خوارزمية التفكير وتفادي الأخطاء الشائعة في التصحيح الرسمي.
              </p>
            </div>

            {/* Progress Count */}
            <div className="flex items-center gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-black text-lg">
                {Object.keys(completedExercises).length} / {exercises50Vault.length}
              </div>
              <div className="text-xs">
                <span className="font-bold text-white block">نسبة الإنجاز المكتملة</span>
                <span className="text-slate-400">تابع تقدمك في الحل اليدوي</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Tools */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
              <input
                type="text"
                placeholder="ابحث بالرمز أو العباره..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs sm:text-sm rounded-xl py-2.5 pr-10 pl-4 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Subject Filter */}
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="all">كل المواد (الرياضيات + الفيزياء)</option>
              <option value="maths">الرياضيات (Maths)</option>
              <option value="physics">الفيزياء (Physique)</option>
            </select>

            {/* Level Filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="all">كل المستويات (سهل، متوسط، باك، تحدي)</option>
              <option value="easy">سهل (Easy)</option>
              <option value="medium">متوسط (Medium)</option>
              <option value="bac">مستوى البكالوريا (Bac)</option>
              <option value="advanced">تحدي متقدم (Advanced)</option>
            </select>
          </div>
        </div>

        {/* Exercises Vault List */}
        <div className="space-y-4">
          {filteredExercises.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl text-center space-y-2">
              <p className="text-slate-400 text-sm">لم يتم العثور على تمارين تطابق معايير البحث.</p>
            </div>
          ) : (
            filteredExercises.map((ex) => {
              const isExpanded = expandedExId === ex.id;
              const isDone = !!completedExercises[ex.id];

              return (
                <div
                  key={ex.id}
                  className={`bg-slate-900 border rounded-3xl overflow-hidden transition-all duration-300 ${
                    isExpanded
                      ? 'border-emerald-500/60 shadow-xl ring-1 ring-emerald-500/20'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Exercise Header Line */}
                  <div
                    onClick={() => setExpandedExId(isExpanded ? null : ex.id)}
                    className="p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
                      <button
                        onClick={(e) => toggleComplete(ex.id, e)}
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold'
                            : 'bg-slate-950 border-slate-700 text-slate-500 hover:border-slate-500'
                        }`}
                        title={isDone ? 'علامة كمكتمل' : 'حدد كمكتمل'}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 px-2 py-0.5 rounded">
                            {ex.code}
                          </span>
                          {levelBadge(ex.level)}
                          <span className="text-xs text-slate-400 font-medium">
                            {ex.subject === 'maths' ? 'الرياضيات' : 'الفيزياء'} • {ex.chapterTitle}
                          </span>
                        </div>

                        <h3 className="font-bold text-base sm:text-lg text-white tracking-tight">
                          {ex.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-slate-400 hidden sm:inline">
                        {isExpanded ? 'إخفاء التفاصيل' : 'استعرض الحل المنهجي'}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-emerald-400 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-slate-800 p-6 sm:p-8 bg-slate-950 space-y-6">
                      {/* Statement Box */}
                      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <span className="text-xs font-bold text-amber-400">نص التمرين الأصلي:</span>
                          <button
                            onClick={() => handlePrint(ex)}
                            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>طباعة التمرين</span>
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                          {ex.statement}
                        </p>
                      </div>

                      {/* Hints */}
                      {ex.hints && ex.hints.length > 0 && (
                        <div className="bg-slate-900/60 border border-amber-500/20 p-4 rounded-xl space-y-1">
                          <span className="text-xs font-bold text-amber-400">تلميحات الحل:</span>
                          <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                            {ex.hints.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Step-by-step Solution */}
                      <div className="space-y-4">
                        <h4 className="font-extrabold text-sm sm:text-base text-emerald-400 flex items-center gap-2">
                          <CheckSquare className="w-4 h-4" />
                          <span>الحل النموذجي المنهجي بالخطوات الست:</span>
                        </h4>

                        <div className="space-y-3">
                          {ex.stepByStepSolution.map((s) => (
                            <div
                              key={s.step}
                              className="bg-slate-900 border border-slate-800/80 p-5 rounded-2xl space-y-2"
                            >
                              <div className="flex items-center gap-2">
                                <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                                  {s.step}
                                </span>
                                <span className="font-bold text-xs sm:text-sm text-white">
                                  {s.title}
                                </span>
                              </div>

                              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-wrap mr-8">
                                {s.explanation}
                              </p>

                              {s.formula && (
                                <div className="mr-8 mt-2 p-3 bg-slate-950 border border-slate-800 text-amber-300 font-mono text-xs rounded-xl dir-ltr text-center font-bold">
                                  {s.formula}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pièges & Astuces */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        {ex.pièges && ex.pièges.length > 0 && (
                          <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-2xl space-y-1">
                            <span className="text-xs font-bold text-red-400">⚠️ Pièges fréquents (الأخطاء الحذرة):</span>
                            <ul className="text-xs text-red-200 list-disc list-inside space-y-1">
                              {ex.pièges.map((p, i) => (
                                <li key={i}>{p}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {ex.astucesBac && (
                          <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-2xl space-y-1">
                            <span className="text-xs font-bold text-amber-400">💡 Astuces Bac (سر التقييم):</span>
                            <p className="text-xs text-amber-200">{ex.astucesBac}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Banner */}
        <div className="bg-gradient-to-r from-emerald-900/60 via-slate-900 to-amber-900/60 border border-emerald-500/30 p-6 rounded-3xl text-center space-y-3">
          <h3 className="text-xl font-bold text-white">أريد الكتيب الكامل لشعبة رياضيات وتكنيك رياضي</h3>
          <p className="text-xs sm:text-sm text-slate-300">
            احصل على الـ 50 تمرينًا كاملة بملف PDF منظم وعالي الجودة، للطباعة أو التصفح بالهاتف.
          </p>
          <button
            onClick={() => onOpenCheckout('PREMIUM')}
            className="px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm hover:scale-105 transition-all shadow-lg cursor-pointer"
          >
            طلب الكتيب كاملاً الآن (Baridimob / CCP)
          </button>
        </div>
      </div>
    </div>
  );
};
