import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, Calendar, BookOpen, Calculator, Zap, Award, Search, Copy, Check } from 'lucide-react';
import { RevisionDay } from '../types';

export const RevisionPlanner: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'formulas' | 'checklist'>('schedule');
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);
  const [searchFormula, setSearchFormula] = useState<string>('');

  // Sample 30-Day revision plan dataset
  const [daysData, setDaysData] = useState<RevisionDay[]>([
    {
      day: 1,
      week: 1,
      subject: 'الرياضيات',
      topic: 'الدوال العددية والنهايات وقوانين الاشتقاق',
      tasks: [
        { id: 'd1-t1', label: 'مراجعة ملخص نهايات الدوال التناظرية والدوال الصماء', done: true },
        { id: 'd1-t2', label: 'حل التمرين المحوري EX-M01 وتأكيد المستقيمات المقاربة', done: true },
        { id: 'd1-t3', label: 'حفظ قوانين مشتقة u/v و الدالة المركبة f(g(x))', done: false }
      ],
      keyFormulas: ["(u/v)' = (u'v - uv') / v²", "lim (sin x / x) = 1"]
    },
    {
      day: 2,
      week: 1,
      subject: 'الفيزياء',
      topic: 'المتابعة الزمنية عن طريق قياس الناقلية والضغط',
      tasks: [
        { id: 'd2-t1', label: 'كتابة معادلة تفاعل الاكسدة والارجاع وجدول التقدم', done: true },
        { id: 'd2-t2', label: 'إثبات عبارة الناقلية σ(t) وجدول التقدم x(t)', done: false },
        { id: 'd2-t3', label: 'إسقاط زمن نصف التفاعل t1/2 من المنحنى', done: false }
      ],
      keyFormulas: ["v_vol = (1/V) × (dx/dt)", "G(t1/2) = (G0 + Gf) / 2"]
    },
    {
      day: 3,
      week: 1,
      subject: 'الرياضيات',
      topic: 'الدوال الأسية والتزايد المقارن',
      tasks: [
        { id: 'd3-t1', label: 'مراجعة خواص exp(a+b) والتزايد المقارن lim (e^x / x^n) = +∞', done: false },
        { id: 'd3-t2', label: 'حل تمرين دراسة دالة أسية كاملة من الكتيب (EX-M03)', done: false }
      ],
      keyFormulas: ["ln(e^x) = x", "lim (x→-∞) x e^x = 0"]
    },
    {
      day: 4,
      week: 1,
      subject: 'الفيزياء',
      topic: 'الظواهر الكهربائية: الدارة RC وشحن وتفريغ المكثفة',
      tasks: [
        { id: 'd4-t1', label: 'إثبات المعادلة التفاضلية للتوتر uC(t) بقانون تجميع التوترات', done: false },
        { id: 'd4-t2', label: 'حساب ثابت الزمن τ = RC وتحويل الوحدات إلى Farad', done: false }
      ],
      keyFormulas: ["uR + uC = E", "τ = RC", "E_C = (1/2) C uC²"]
    }
  ]);

  const toggleTask = (dayNum: number, taskId: string) => {
    setDaysData(prev =>
      prev.map(d => {
        if (d.day === dayNum) {
          return {
            ...d,
            tasks: d.tasks.map(t => (t.id === taskId ? { ...t, done: !t.done } : t))
          };
        }
        return d;
      })
    );
  };

  const totalTasks = daysData.flatMap(d => d.tasks).length;
  const completedTasks = daysData.flatMap(d => d.tasks).filter(t => t.done).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const formulaCheatsheet = [
    { subject: 'الرياضيات', topic: 'الدوال والاشتقاق', name: 'مشتق الكسر (u/v)', formula: "(u/v)' = (u'v - uv') / v²" },
    { subject: 'الرياضيات', topic: 'الدوال والاشتقاق', name: 'الدالة المركبة (f ∘ g)', formula: "(f ∘ g)'(x) = g'(x) × f'(g(x))" },
    { subject: 'الرياضيات', topic: 'الدوال الأسية', name: 'التزايد المقارن الأس', formula: "lim (x→+∞) (e^x / x^n) = +∞" },
    { subject: 'الرياضيات', topic: 'الدوال اللوغاريتمية', name: 'التزايد المقارن اللوغاريتمي', formula: "lim (x→0+) x^n ln(x) = 0" },
    { subject: 'الرياضيات', topic: 'المتتاليات', name: 'مجموع متتالية هندسية', formula: "Sn = u0 × (1 - q^(n+1)) / (1 - q)" },
    { subject: 'الرياضيات', topic: 'الأعداد المركبة', name: 'صيغة أويلر (Euler)', formula: "e^(iθ) = cos θ + i sin θ" },
    { subject: 'الفيزياء', topic: 'المتابعة الزمنية', name: 'السرعة الحجمية للتفاعل', formula: "v_vol = (1/V_tot) × (dx/dt)" },
    { subject: 'الفيزياء', topic: 'المتابعة الزمنية', name: 'زمن نصف التفاعل t1/2', formula: "x(t1/2) = x_max / 2" },
    { subject: 'الفيزياء', topic: 'الدارة RC', name: 'ثابت الزمن RC', formula: "τ = R × C" },
    { subject: 'الفيزياء', topic: 'الدارة RC', name: 'الطاقة المخزنة بالمكثفة', formula: "E_C = (1/2) C u_C²" },
    { subject: 'الفيزياء', topic: 'الميكانيك والأقمار', name: 'قانون الجذب العام لنيوتن', formula: "F_g = G × (M × m) / r²" },
    { subject: 'الفيزياء', topic: 'الميكانيك والأقمار', name: 'القانون الثالث لكبلر', formula: "T² / r³ = 4π² / (G M)" }
  ];

  const filteredFormulas = formulaCheatsheet.filter(
    f => f.name.toLowerCase().includes(searchFormula.toLowerCase()) ||
         f.topic.toLowerCase().includes(searchFormula.toLowerCase()) ||
         f.formula.toLowerCase().includes(searchFormula.toLowerCase())
  );

  const copyFormulaText = (fText: string) => {
    navigator.clipboard.writeText(fText);
    setCopiedFormula(fText);
    setTimeout(() => setCopiedFormula(null), 2000);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Title Header */}
        <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>خطة مراجعة البكالوريا (30-Day Planning)</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              برنامج المراجعة والـ Checklist وقوانين الباك
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              قسم وقتك، تابع المهام اليومية، واحفظ أهم القوانين للتحضير المتكامل.
            </p>
          </div>

          {/* Progress Tracker */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 min-w-[220px]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300">نسبة المراجعة المكتملة</span>
              <span className="font-bold text-emerald-400">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-emerald-500 to-amber-400 h-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 block text-right">
              أنجزت {completedTasks} من {totalTasks} مهمة محددة
            </span>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              activeTab === 'schedule'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            جدول المراجعة (30 يوماً)
          </button>

          <button
            onClick={() => setActiveTab('formulas')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              activeTab === 'formulas'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            بطاقات القوانين السريعة (Fiches Formules)
          </button>
        </div>

        {/* TAB 1: 30-DAY SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {daysData.map((day) => (
                <div
                  key={day.day}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-lg hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center">
                        {day.day}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-amber-400 block">اليوم {day.day}</span>
                        <h3 className="font-bold text-sm sm:text-base text-white">{day.topic}</h3>
                      </div>
                    </div>

                    <span className="text-xs font-bold bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-lg text-slate-300">
                      {day.subject}
                    </span>
                  </div>

                  {/* Tasks List */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-400 block">مهام اليوم:</span>
                    {day.tasks.map((task) => (
                      <label
                        key={task.id}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => toggleTask(day.day, task.id)}
                          className="mt-1 accent-emerald-500 w-4 h-4 rounded cursor-pointer"
                        />
                        <span className={`text-xs sm:text-sm ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                          {task.label}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Key formulas */}
                  {day.keyFormulas && day.keyFormulas.length > 0 && (
                    <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl space-y-1">
                      <span className="text-[11px] font-bold text-amber-400 block">قوانين اليوم المفتاحية:</span>
                      <div className="flex flex-wrap gap-2 dir-ltr">
                        {day.keyFormulas.map((f, i) => (
                          <span key={i} className="text-xs font-mono font-bold bg-slate-900 border border-slate-800 text-emerald-300 px-2 py-1 rounded">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: FORMULA CHEATSHEET */}
        {activeTab === 'formulas' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="ابحث في القوانين الرياضية والفيزيائية..."
                  value={searchFormula}
                  onChange={(e) => setSearchFormula(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white text-xs sm:text-sm rounded-xl py-2.5 pr-10 pl-4 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFormulas.map((form, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-md hover:border-amber-500/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                      {form.subject}
                    </span>
                    <span className="text-xs text-slate-400">{form.topic}</span>
                  </div>

                  <h4 className="font-bold text-sm text-white">{form.name}</h4>

                  <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl font-mono text-sm sm:text-base font-bold text-amber-300 text-center dir-ltr flex items-center justify-between gap-2">
                    <span>{form.formula}</span>
                    <button
                      onClick={() => copyFormulaText(form.formula)}
                      className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                      title="نسخ القانون"
                    >
                      {copiedFormula === form.formula ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
