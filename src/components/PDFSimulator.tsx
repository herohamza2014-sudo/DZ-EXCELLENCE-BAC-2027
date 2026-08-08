import React, { useState } from 'react';
import { FileText, ShieldCheck, Printer, Sparkles, User, Mail, Phone, MapPin, Lock, Eye, Download } from 'lucide-react';
import { StudentWatermark } from '../types';

export const PDFSimulator: React.FC = () => {
  const [student, setStudent] = useState<StudentWatermark>({
    studentName: 'محمد أمين بن علي',
    email: 'amine.bac2027@gmail.com',
    phone: '0661234567',
    orderId: 'BAC-2027-9842',
    wilaya: '16 - الجزائر العاصمة'
  });

  const [activePreviewPage, setActivePreviewPage] = useState<number>(1);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>معاينة الكتيب وبصمة الأمان المائية</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              معاينة الكتيب الرقمي وشكل الصفحات المخصصة
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              يصدر الكتيب الرقمي مخصصاً باسمك وبصمتك المائية لحماية حقوقك الشخصية وتتبع الإنجاز.
            </p>
          </div>

          <button
            onClick={handlePrintPdf}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg flex items-center gap-2 cursor-pointer transition-all self-start md:self-center"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة معاينة الصفحات</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Watermark Customization Panel */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 h-fit">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-base border-b border-slate-800 pb-3">
              <ShieldCheck className="w-5 h-5" />
              <span>تخصيص البصمة المائية (Watermark)</span>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <label className="text-slate-400 block font-medium">اسم الطالب(ة) الكامل:</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                  <input
                    type="text"
                    value={student.studentName}
                    onChange={(e) => setStudent({ ...student, studentName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 block font-medium">البريد الإلكتروني:</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                  <input
                    type="text"
                    value={student.email}
                    onChange={(e) => setStudent({ ...student, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 block font-medium">رقم الهاتف:</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                  <input
                    type="text"
                    value={student.phone}
                    onChange={(e) => setStudent({ ...student, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 block font-medium">الولاية:</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                  <input
                    type="text"
                    value={student.wilaya}
                    onChange={(e) => setStudent({ ...student, wilaya: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pr-10 pl-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  رقم حماية الطلب الأصلي:
                </span>
                <span className="font-mono text-sm font-bold text-amber-300 block">{student.orderId}</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed border-t border-slate-800 pt-3">
              تظهر هذه البيانات كعلامة مائية خفيفة وغير مزعجة على خلفية كل صفحة من الكتيب لتأمين الملكية ومنع إعادة النشر غير الشرعي.
            </p>
          </div>

          {/* Book Page Preview Simulator */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-xs font-bold text-slate-300">اختر الصفحات للمعاينة:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActivePreviewPage(1)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    activePreviewPage === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400'
                  }`}
                >
                  الغلاف الرسمي
                </button>
                <button
                  onClick={() => setActivePreviewPage(2)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    activePreviewPage === 2 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400'
                  }`}
                >
                  صفحة التمارين الأصلي
                </button>
                <button
                  onClick={() => setActivePreviewPage(3)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    activePreviewPage === 3 ? 'bg-emerald-600 text-white' : 'bg-slate-950 text-slate-400'
                  }`}
                >
                  صفحة الحل المنهجي
                </button>
              </div>
            </div>

            {/* Simulated Booklet Sheet */}
            <div className="bg-white text-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl relative min-h-[550px] border border-slate-200 overflow-hidden select-none">
              {/* WATERMARK OVERLAY */}
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center rotate-[-25deg] opacity-[0.08] text-center space-y-4 font-mono font-bold text-lg sm:text-2xl text-slate-900">
                <div>{student.studentName}</div>
                <div>{student.email} • {student.phone}</div>
                <div>{student.wilaya} • {student.orderId}</div>
                <div>BAC EXCELLENCE DZ 2027</div>
              </div>

              {/* SHEET CONTENT: Page 1 (Cover) */}
              {activePreviewPage === 1 && (
                <div className="text-center space-y-8 my-auto py-8">
                  <div className="inline-block bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    أكاديمية التميز والنجاح في البكالوريا 2027
                  </div>

                  <div className="space-y-3">
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                      50 Exercices Incontournables
                    </h1>
                    <h2 className="text-xl sm:text-2xl font-bold text-emerald-700">
                      BAC ALGÉRIE 2027 • Mathématiques & Physique
                    </h2>
                    <p className="text-sm font-semibold text-amber-600 tracking-widest uppercase">
                      Comprendre • S entraîner • Réussir
                    </p>
                  </div>

                  <div className="border-y border-slate-200 py-6 max-w-md mx-auto text-xs text-slate-600 space-y-2">
                    <p><strong>الشعبة:</strong> رياضيات / تقني رياضي / علوم تجريبية</p>
                    <p><strong>المحتوى:</strong> ملخصات، تمارين أصلية، حلول نموذجية، وأسرار التصحيح</p>
                  </div>

                  <div className="text-xs text-slate-500 font-bold">
                    نسخة خاصة ومرخصة للطالب: <span className="text-slate-900 underline">{student.studentName}</span> ({student.wilaya})
                  </div>
                </div>
              )}

              {/* SHEET CONTENT: Page 2 (Exercise) */}
              {activePreviewPage === 2 && (
                <div className="space-y-6 text-right">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs font-bold text-slate-500">
                    <span>BAC 2027 • Mathématiques</span>
                    <span className="text-emerald-700 font-mono">EX-M03 (Bac Style)</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    تمرين شامل حول الدالة الأسية ونقطة الانعطاف
                  </h3>

                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-xs sm:text-sm text-slate-800 leading-relaxed space-y-2">
                    <p className="font-bold text-slate-900">نص التمرين:</p>
                    <p>لتكن الدالة f المعرفة على ℝ بـ: f(x) = (x - 1) e^x + 1.</p>
                    <p>1. احسب نهايات f عند +∞ و -∞.</p>
                    <p>2. ادرس تغيرات الدالة f وشكل جدول التغيرات Tableau de variations.</p>
                    <p>3. أثبت أن المنحنى البياني (Cf) يقبل نقطة انعطاف I يطلب تحديد إحداثياتها بدقة.</p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-900 space-y-1">
                    <span className="font-bold">⚠️ Pièges fréquents:</span>
                    <p>الخطأ في حساب مشتق الجداء u×v دون انتباه، والخلط في تعيين إشارة المشتقة الثانية f''(x).</p>
                  </div>
                </div>
              )}

              {/* SHEET CONTENT: Page 3 (Solution) */}
              {activePreviewPage === 3 && (
                <div className="space-y-6 text-right">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs font-bold text-slate-500">
                    <span>Correction Détaillée</span>
                    <span className="text-emerald-700 font-mono">EX-M03 Solution</span>
                  </div>

                  <h3 className="text-xl font-bold text-emerald-800">
                    الحل النموذجي المنهجي بالتفصيل
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm text-slate-800">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                      <span className="font-bold text-slate-900">الخطوة 1: النهايات التزايد المقارن</span>
                      <p>f(x) = x e^x - e^x + 1. بما أن lim (x→-∞) x e^x = 0 فإن lim (x→-∞) f(x) = 1.</p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                      <span className="font-bold text-slate-900">الخطوة 2: حساب المشتقة ونقطة الانعطاف</span>
                      <p>f'(x) = x e^x. والمشتقة الثانية f''(x) = (x + 1) e^x.</p>
                      <p>انعدام f''(x) عند x = -1 وتغير إشارتها يثبت أن I(-1, 1 - 2/e) هي نقطة الانعطاف.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
