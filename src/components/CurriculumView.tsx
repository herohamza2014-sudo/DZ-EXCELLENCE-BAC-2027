import React, { useState } from 'react';
import { 
  BookOpen, Calculator, Zap, CheckCircle2, AlertTriangle, Lightbulb, 
  HelpCircle, Trophy, ArrowRight, FileText, Check, ChevronDown
} from 'lucide-react';
import { mathsChapters, physicsChapters } from '../data/curriculumData';
import { ChapterData, SubjectType } from '../types';

interface CurriculumViewProps {
  onOpenCheckout: (packageName?: string) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({ onOpenCheckout }) => {
  const [activeSubject, setActiveSubject] = useState<SubjectType>('maths');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('math-1');
  const [activeSection, setActiveSection] = useState<string>('resume');
  
  // Interactive mini-test state
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showTestResults, setShowTestResults] = useState<boolean>(false);
  const [showChallengeSolution, setShowChallengeSolution] = useState<boolean>(false);

  const chapters = activeSubject === 'maths' ? mathsChapters : physicsChapters;
  const chapter: ChapterData = chapters.find(c => c.id === selectedChapterId) || chapters[0];

  const handleSubjectChange = (subject: SubjectType) => {
    setActiveSubject(subject);
    const newChapters = subject === 'maths' ? mathsChapters : physicsChapters;
    setSelectedChapterId(newChapters[0].id);
    setUserAnswers({});
    setShowTestResults(false);
    setShowChallengeSolution(false);
  };

  const handleChapterChange = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setUserAnswers({});
    setShowTestResults(false);
    setShowChallengeSolution(false);
  };

  const sections = [
    { id: 'resume', label: '1. Résumé (ملخص مركز)' },
    { id: 'methode', label: '2. Méthode (طريقة الحل)' },
    { id: 'formules', label: '3. Formules (القوانين الحيوية)' },
    { id: 'exemple', label: '4. Exemple (مثال تطبيقي)' },
    { id: 'pieges', label: '5. Pièges (الأخطاء الشائعة)' },
    { id: 'astuces', label: '6. Astuces Bac (نصائح الباك)' },
    { id: 'minitest', label: '7. Mini-Test (اختبار تفاعلي)' },
    { id: 'challenge', label: '8. Challenge (تمرين التحدي)' }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header & Subject Toggle - Bento Box */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
          <div className="md:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>منهاج البكالوريا الرسمية DZ 2027</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              المنهاج والدروس الكاملة (Maths & Physique)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              استعرض الدروس، الطرق المنهجية، القوانين، الأخطاء الشائعة، واختبر نفسك فورياً.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <div className="flex items-center bg-slate-950 p-1.5 rounded-2xl border border-slate-800 w-full sm:w-auto">
              <button
                onClick={() => handleSubjectChange('maths')}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeSubject === 'maths'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span>الرياضيات (Maths)</span>
              </button>

              <button
                onClick={() => handleSubjectChange('physics')}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeSubject === 'physics'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>الفيزياء (Physique)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chapters Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => handleChapterChange(ch.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border cursor-pointer ${
                selectedChapterId === ch.id
                  ? 'bg-slate-900 border-emerald-500 text-emerald-400 shadow-lg ring-1 ring-emerald-500/30'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">
                {ch.number}
              </span>
              <span>{ch.titleAr}</span>
            </button>
          ))}
        </div>

        {/* Chapter Header Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-md">
                {chapter.titleFr}
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white mt-2">
                الفصل {chapter.number}: {chapter.titleAr}
              </h3>
            </div>

            <button
              onClick={() => onOpenCheckout('PREMIUM')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-bold text-xs hover:scale-105 transition-all shadow-md cursor-pointer"
            >
              تحميل الفصل كاملاً بصيغة PDF
            </button>
          </div>

          {/* Section Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto py-2 no-scrollbar">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeSection === sec.id
                    ? 'bg-emerald-500 text-slate-950 font-extrabold shadow'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          {/* SECTION CONTENT DISPLAY */}
          <div className="pt-4">
            {/* 1. Résumé */}
            {activeSection === 'resume' && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
                  <BookOpen className="w-5 h-5" />
                  <span>1. Résumé - الملخص العلمي المركز</span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed bg-slate-900 p-4 rounded-xl border border-slate-800/80">
                  {chapter.summary}
                </p>
              </div>
            )}

            {/* 2. Méthode */}
            {activeSection === 'methode' && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                  <Lightbulb className="w-5 h-5" />
                  <span>2. Méthode - خوارزمية الحل خطوة بخطوة</span>
                </div>
                <div className="space-y-3">
                  {chapter.methodSteps.map((step, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl text-xs sm:text-sm text-slate-200 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Formules */}
            {activeSection === 'formules' && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
                  <Calculator className="w-5 h-5" />
                  <span>3. Formules essentielles - القوانين الحيوية</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapter.essentialFormules.map((form, idx) => (
                    <div key={idx} className="bg-slate-900 border border-emerald-500/20 p-5 rounded-2xl space-y-2">
                      <span className="text-xs font-bold text-emerald-400">{form.name}</span>
                      <div className="text-base sm:text-lg font-mono font-bold text-amber-300 bg-slate-950 p-3 rounded-xl border border-slate-800 text-center dir-ltr">
                        {form.formula}
                      </div>
                      {form.note && <p className="text-xs text-slate-400">{form.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Exemple */}
            {activeSection === 'exemple' && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-teal-400 font-bold text-base">
                  <FileText className="w-5 h-5" />
                  <span>4. Exemple d application - مثال تطبيقي محلول</span>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                    <span className="text-xs font-bold text-amber-400">المسألة:</span>
                    <p className="text-sm text-slate-200">{chapter.applicationExample.problem}</p>
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-500/30 p-5 rounded-xl space-y-2 dir-ltr text-left">
                    <span className="text-xs font-bold text-emerald-400 font-sans">Solution Détaillée:</span>
                    <pre className="text-xs sm:text-sm text-slate-200 font-mono whitespace-pre-wrap leading-relaxed">
                      {chapter.applicationExample.solution}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Pièges */}
            {activeSection === 'pieges' && (
              <div className="bg-slate-950 border border-red-500/30 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-red-400 font-bold text-base">
                  <AlertTriangle className="w-5 h-5" />
                  <span>5. Pièges fréquents - الأخطاء الشائعة في البكالوريا</span>
                </div>
                <div className="space-y-3">
                  {chapter.traps.map((trap, idx) => (
                    <div key={idx} className="bg-slate-900 border border-red-500/20 p-4 rounded-xl text-xs sm:text-sm text-red-200 flex items-start gap-3">
                      <span className="text-red-400 font-bold shrink-0">⚠️</span>
                      <span className="leading-relaxed">{trap}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Astuces Bac */}
            {activeSection === 'astuces' && (
              <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                  <Lightbulb className="w-5 h-5" />
                  <span>6. Astuces Bac - نصائح وأسرار التصحيح</span>
                </div>
                <div className="space-y-3">
                  {chapter.bacTips.map((tip, idx) => (
                    <div key={idx} className="bg-slate-900 border border-amber-500/20 p-4 rounded-xl text-xs sm:text-sm text-amber-200 flex items-start gap-3">
                      <span className="text-amber-400 font-bold shrink-0">💡</span>
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. Mini-Test */}
            {activeSection === 'minitest' && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
                    <HelpCircle className="w-5 h-5" />
                    <span>7. Mini-Test - اختبار اختباري سريع</span>
                  </div>
                  <button
                    onClick={() => setShowTestResults(!showTestResults)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 text-xs font-bold border border-emerald-500/40 hover:bg-emerald-600 hover:text-white transition-all"
                  >
                    {showTestResults ? 'إخفاء الإجابات' : 'عرض التقييم والتصحيح'}
                  </button>
                </div>

                <div className="space-y-6">
                  {chapter.miniTest.map((t, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
                      <h4 className="font-bold text-sm sm:text-base text-white">
                        سؤال {idx + 1}: {t.question}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {t.options.map((opt, oIdx) => {
                          const isSelected = userAnswers[idx] === oIdx;
                          const isCorrect = t.answerIndex === oIdx;

                          let btnStyle = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700';
                          if (isSelected) btnStyle = 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold';
                          if (showTestResults && isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';

                          return (
                            <button
                              key={oIdx}
                              onClick={() => setUserAnswers({ ...userAnswers, [idx]: oIdx })}
                              className={`p-3 rounded-xl border text-xs sm:text-sm text-right transition-all cursor-pointer ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {showTestResults && (
                        <div className="mt-2 p-3 bg-slate-950 border border-emerald-500/30 rounded-xl text-xs text-slate-300 space-y-1">
                          <span className="font-bold text-emerald-400">التفسير العلمي:</span>
                          <p>{t.explanation}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Challenge */}
            {activeSection === 'challenge' && (
              <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                  <Trophy className="w-5 h-5" />
                  <span>8. Challenge Bac - تمرين التحدي للأوائل</span>
                </div>

                <div className="bg-slate-900 border border-amber-500/20 p-5 rounded-2xl space-y-3">
                  <h4 className="font-bold text-base text-amber-300">{chapter.challenge.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{chapter.challenge.problem}</p>

                  <button
                    onClick={() => setShowChallengeSolution(!showChallengeSolution)}
                    className="mt-2 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center gap-2 hover:bg-amber-400 transition-all cursor-pointer"
                  >
                    <span>{showChallengeSolution ? 'إخفاء حل التحدي' : 'كشف الحل النموذجي للتحدي'}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showChallengeSolution ? 'rotate-180' : ''}`} />
                  </button>

                  {showChallengeSolution && (
                    <div className="mt-4 p-5 bg-slate-950 border border-emerald-500/30 rounded-xl space-y-2 dir-ltr text-left">
                      <span className="text-xs font-bold text-emerald-400 font-sans">Solution du Challenge:</span>
                      <pre className="text-xs sm:text-sm text-slate-200 font-mono whitespace-pre-wrap leading-relaxed">
                        {chapter.challenge.solution}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
