import React, { useState } from 'react';
import { 
  Flame, CheckCircle2, XCircle, ShieldCheck, HelpCircle, 
  Sparkles, Award, Star, ArrowLeft, MessageCircle, FileText, CheckSquare, 
  Zap, Clock, Phone, AlertTriangle, Layers
} from 'lucide-react';
import { pricingPackages } from '../data/marketingData';

interface HeroLandingProps {
  onOpenCheckout: (packageName?: string) => void;
  setActiveTab: (tab: string) => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({ onOpenCheckout, setActiveTab }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const whatsappNumber = '0656341707';
  const whatsappUrl = `https://wa.me/213656341707?text=${encodeURIComponent('السلام عليكم، أريد طلب الحقيبة الرقمية لبكالوريا 2027')}`;

  const faqs = [
    {
      q: 'كيف أستلم الكتيب والحقيبة الرقمية بعد الدفع؟',
      a: 'بمجرد تحويل المبلغ عبر Baridimob أو CCP وإرسال صورة وصل التحويل عبر الواتساب (0656341707)، سيتم تزويدك برابط مباشر وفوري لتنزيل الحقيبة بصيغة PDF عالية الجودة مع تفعيل حسابك في المنصة وبصمتك المائية الشخصية.'
    },
    {
      q: 'هل المحتوى مطابق لبرنامج البكالوريا الجديدة 2027 شعبة رياضيات وتقني رياضي؟',
      a: 'نعم 100%! المحتوى تم إعداده وتدقيقه وفق التدرجات السنوية الرسمية لوزارة التربية الوطنية الجزائرية مع التركيز على المنهجية الرسمية للتصحيح في البكالوريا.'
    },
    {
      q: 'ما هي حماية البصمة المائية (Watermark) وكيف توفر الأمان للكتيب؟',
      a: 'كل نسخة يتم إصدارها تحتوي على بصمة مائية شفافة وأنيقة تتضمن اسمك الكامل، رقم هاتفك، والبريد الإلكتروني على كل صفحة. هذا يحمي ملكيتك الشخصية ويمنع إعادة نشرها بطريقة غير شرعية.'
    },
    {
      q: 'هل أستطيع تصفح الكتيب من الهاتف أو طباعته على الورق؟',
      a: 'بالتأكيد! الكتيب مصمم بصيغة PDF متجاوبة ومريحة جداً للعين أثناء التصفح من الهاتف أو التابلت، ومجهز بأبعاد قياسية مناسبة للطباعة الورقية عالية الدقة.'
    },
    {
      q: 'ما هي ميزة "أستاذ البكالوريا الذكي" وكيف تساعدني؟',
      a: 'مساعد ذكي مدعوم بنموذج Gemini المتقدم تم تدريبه خصيصاً على برنامج البكالوريا الجزائرية، يقوم بتفكيك أي سؤال رياضياتي أو فيزيائي تشك فيه، ويدلك على خطوات التفكير والتعليل السليم على مدار 24/7.'
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      {/* Hero Section - Bento Grid Layout */}
      <section className="relative overflow-hidden py-12 lg:py-20 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          
          {/* Main Hero Bento Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Primary Hero Tile (Spans 8 Columns) */}
            <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-5 relative z-10">
                {/* Badge Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>الحقيبة الرقمية الأولى المخصصة لبكالوريا الجزائر 2027 🇩🇿</span>
                </div>

                {/* Title */}
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  لا تحفظ الحلول العشوائية..<br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
                    امتلك خوارزمية التفكير
                  </span> لتفكيك أي سؤال في الباك!
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed max-w-2xl">
                  حقيبة تعليمية أصلية ومتكاملة في <strong className="text-emerald-400 font-bold">الرياضيات والفيزياء</strong> لشعبة رياضيات وتكنيك رياضي. تشمل 50 تمرينًا محوريًا أصليًا متدرجًا، حلولاً نموذجية، ملخصات مركزة ومساعد ذكي يرافقك طيلة السنة.
                </p>
              </div>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 relative z-10">
                <button
                  onClick={() => onOpenCheckout('PREMIUM')}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Flame className="w-5 h-5 text-slate-950 fill-current" />
                  <span>احجز نسختك الرقمية الآن (3800 DA)</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-emerald-500/30 text-emerald-300 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>استفسر عبر الواتساب المباشر</span>
                </a>
              </div>
            </div>

            {/* Secondary Bento Tile: Quick Bac Stats & Features (Spans 4 Columns) */}
            <div className="lg:col-span-4 grid grid-cols-1 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold text-slate-400">مواصفات الحقيبة 2027</span>
                  <Award className="w-5 h-5 text-amber-400" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0">
                      50
                    </div>
                    <div>
                      <span className="font-bold text-xs text-white block">تمرين محوري أصلي</span>
                      <span className="text-[11px] text-slate-400">مقسمة حسب الدروس والمستويات</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0">
                      24/7
                    </div>
                    <div>
                      <span className="font-bold text-xs text-white block">أستاذ البكالوريا الذكي</span>
                      <span className="text-[11px] text-slate-400">مساعد ذكاء اصطناعي تفاعلي</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">
                      PDF
                    </div>
                    <div>
                      <span className="font-bold text-xs text-white block">كتيب رقمي بـ Watermark</span>
                      <span className="text-[11px] text-slate-400">مخصص باسمك وبصمة الأمان</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>تأكيد وتسليم فوري</span>
                  </span>
                  <span>البريد / Baridimob / CCP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Quick Navigation Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => setActiveTab('curriculum')}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl flex items-center justify-between text-right group cursor-pointer transition-all"
            >
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">القسم الأول</span>
                <span className="font-bold text-xs sm:text-sm text-white group-hover:text-emerald-400 transition-colors">
                  منهاج الدروس والملخصات
                </span>
              </div>
              <FileText className="w-4 h-4 text-emerald-400" />
            </button>

            <button
              onClick={() => setActiveTab('exercises')}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl flex items-center justify-between text-right group cursor-pointer transition-all"
            >
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">القسم الثاني</span>
                <span className="font-bold text-xs sm:text-sm text-white group-hover:text-amber-400 transition-colors">
                  50 تمرينًا محوريًا
                </span>
              </div>
              <CheckSquare className="w-4 h-4 text-amber-400" />
            </button>

            <button
              onClick={() => setActiveTab('tutor')}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl flex items-center justify-between text-right group cursor-pointer transition-all"
            >
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">القسم الثالث</span>
                <span className="font-bold text-xs sm:text-sm text-white group-hover:text-teal-400 transition-colors">
                  أستاذ الباك الذكي (AI)
                </span>
              </div>
              <Sparkles className="w-4 h-4 text-teal-400" />
            </button>

            <button
              onClick={() => setActiveTab('planner')}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl flex items-center justify-between text-right group cursor-pointer transition-all"
            >
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">القسم الرابع</span>
                <span className="font-bold text-xs sm:text-sm text-white group-hover:text-emerald-400 transition-colors">
                  برنامج المراجعة (30 يوم)
                </span>
              </div>
              <Clock className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

        </div>
      </section>

      {/* Problem Section - Bento Cards */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>المشكلة الحقيقية لطالب البكالوريا</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              لماذا يفشل الكثير في تحصيل معدل ممتازة بالرغم من كثرة المراجعة؟
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              معظم طلبة البكالوريا يقعون في فخ الحفظ الظاهري والحل العشوائي مسبباً الضياع عند ورود أي سؤال جديد.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-red-500/20 p-6 rounded-3xl space-y-3 hover:border-red-500/40 transition-colors shadow-lg">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center font-black text-sm">
                01
              </div>
              <h3 className="font-bold text-base text-white">تشتت المصادر والملازم</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                جمع مئات الملازم والملفات غير المنظمة من فيسبوك وتليجرام يسبب التشتت وضياع الوقت الذهبي للمراجعة.
              </p>
            </div>

            <div className="bg-slate-900 border border-red-500/20 p-6 rounded-3xl space-y-3 hover:border-red-500/40 transition-colors shadow-lg">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center font-black text-sm">
                02
              </div>
              <h3 className="font-bold text-base text-white">حفظ التمارين بدلا من المنهجية</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                حفظ خطة حل تمرين معين يجعلك عاجزاً فور تغيير طريقة صياغة السؤال في مواضيع البكالوريا الرسمية.
              </p>
            </div>

            <div className="bg-slate-900 border border-red-500/20 p-6 rounded-3xl space-y-3 hover:border-red-500/40 transition-colors shadow-lg">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center font-black text-sm">
                03
              </div>
              <h3 className="font-bold text-base text-white">السقوط في الأخطاء الشائعة (Pièges)</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                خسارة نقاط مجانية في إشارة المشتقة، أو الوحدات الفيزيائية، أو شروط الاستمرارية بسبب غياب التنبه المسبق.
              </p>
            </div>

            <div className="bg-slate-900 border border-red-500/20 p-6 rounded-3xl space-y-3 hover:border-red-500/40 transition-colors shadow-lg">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center font-black text-sm">
                04
              </div>
              <h3 className="font-bold text-base text-white">ارتفاع تكاليف الدروس الخصوصية</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                إنفاق مبالغ طائلة شهرياً في الدروس المكتظة دون الحصول على متابعة فردية أو إجابة فورية عن التساؤلات.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Bento Grid Section */}
      <section className="py-16 bg-slate-900/60 border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>الحل الاحترافي المتكامل</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              حقيبة "Bac Excellence DZ 2027" - حلول ذكية بين يديك
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              صممت هذه الحقيبة الرقمية خصيصاً لتمنحك منهجية المنظومة الرسمية للتصحيح مع تبسيط فرنسي تعليمي واضح وسلس.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-3xl space-y-4 hover:border-emerald-500 transition-colors shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">ملخصات وخرائط ذهنية (Résumés)</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                ملخصات مركزة وقوانين حاسمة لكل فصل بالفرنسية التعليمية الجزائرية المبسطة مع توضيح مفاهيمي بالعربية لسهولة الفهم الحقيقي.
              </p>
            </div>

            <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl space-y-4 hover:border-amber-500 transition-colors shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <CheckSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">50 تمرينًا محوريًا أصليًا</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                تمارين أصلية مقسمة بدقة حسب المستويات (سهل، متوسط، مستوى بكالوريا، ومستوى تحدي) مع حلول نموذجية متدرجة تضمن بناء المنهجية.
              </p>
            </div>

            <div className="bg-slate-900 border border-teal-500/30 p-6 rounded-3xl space-y-4 hover:border-teal-500 transition-colors shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">أستاذ البكالوريا الذكي 24/7</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                مساعد ذكاء اصطناعي تفاعلي مرخص يجيب على أي سؤال في التمارين أو الدروس ويفكك خطوات التفكير خطوة بخطوة دون ملل.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>عروض الاستثمار في نجاحك</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white">
              اختر العرض المناسب وابدأ المراجعة الفعالة فوراً
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              الدفع ميسر وسريع عبر <strong className="text-amber-400 font-bold">Baridimob / CCP</strong> مع تأكيد فوري عبر الواتساب المباشر <strong className="text-emerald-400 font-bold">0656341707</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {pricingPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative bg-slate-900 rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                  pkg.popular
                    ? 'border-amber-400/80 ring-2 ring-amber-400/30 shadow-2xl shadow-amber-500/10 scale-105 z-20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>العرض الأكثر طلباً وتوصية</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 px-2 py-0.5 rounded">
                      {pkg.nameAr}
                    </span>
                    <h3 className="text-2xl font-black text-white mt-2">{pkg.name}</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{pkg.tagline}</p>
                  </div>

                  <div className="flex items-baseline gap-2 py-2 border-y border-slate-800">
                    <span className="text-4xl font-black text-white">{pkg.priceDZD}</span>
                    <span className="text-lg font-bold text-amber-400">DZD (دج)</span>
                    <span className="text-xs text-slate-400 mr-auto">تدفع مرة واحدة فقط</span>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-slate-800">
                  <button
                    onClick={() => onOpenCheckout(pkg.name)}
                    className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 shadow-lg shadow-amber-500/20'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{pkg.ctaText}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Baridimob / CCP notice */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-2xl mx-auto text-center space-y-3 shadow-lg">
            <div className="flex items-center justify-center gap-2 text-amber-400 font-bold text-xs sm:text-sm">
              <Zap className="w-4 h-4" />
              <span>طريقة الدفع المحلية المعتمدة في الجزائر 🇩🇿</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              يمكنك التحويل بسهولة عبر تطبيق <strong className="text-white font-bold">Baridimob</strong> أو عبر <strong className="text-white font-bold">مكتب البريد CCP</strong>. استلام الكتيب ورابط المنصة يتطلب دقيقتين فقط بعد إرسال الوصل للواتساب!
            </p>
          </div>
        </div>
      </section>

      {/* Target Audience Bento Section */}
      <section className="py-16 bg-slate-900/40 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Suitable for */}
            <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
                <CheckCircle2 className="w-6 h-6" />
                <span>لمن هذه الحقيبة الرقمية؟</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>تلاميذ 3 ثانوي (شعبة رياضيات، تقني رياضي، علوم تجريبية).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>الراغبين في تحقيق معدل +16 والالتحاق بالمدارس العليا والطب.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>من يريد امتلاك منهجية الإجابة الرسمية واكتشاف أسرار التنقيط في الباك.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>من ينشد المراجعة المنظمة دون تشتت بين الملازم المختلفة.</span>
                </li>
              </ul>
            </div>

            {/* Not suitable for */}
            <div className="bg-slate-900 border border-red-500/30 rounded-3xl p-8 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 text-red-400 font-bold text-lg">
                <XCircle className="w-6 h-6" />
                <span>لمن ليس هذا المنتج؟</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span>من يبحث عن الطرق السحرية لحفظ الحلول دون أداء مجهود الفهم.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span>من يفضل تأجيل المراجعة لليلة الامتحان.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span>من لا يرغب في حل التمارين بنفسه واستعمال ورقة المحاولات.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Bento Accordions */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>الأسئلة الشائعة FAQ</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              إجابات عن تساؤلاتك قبل الشراء
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors hover:border-slate-700"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-right p-5 font-bold text-xs sm:text-base text-white flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className="text-emerald-400 font-bold text-lg">{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            جاهز لتحقيق معدل التميز في بكالوريا 2027؟
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto">
            احصل على نسختك الرقمية الموثوقة الآن وانضم إلى التلاميذ المتميزين مع المرافقة المستمرة عبر الواتساب والتليجرام.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenCheckout('PREMIUM')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Flame className="w-5 h-5 fill-current" />
              <span>طلب الحقيبة الآن (3800 DA)</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>تواصل عبر الواتساب: {whatsappNumber}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
