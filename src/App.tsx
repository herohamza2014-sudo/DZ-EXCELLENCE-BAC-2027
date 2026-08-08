import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroLanding } from './components/HeroLanding';
import { CurriculumView } from './components/CurriculumView';
import { ExerciseBrowser } from './components/ExerciseBrowser';
import { AIBacTutor } from './components/AIBacTutor';
import { RevisionPlanner } from './components/RevisionPlanner';
import { PDFSimulator } from './components/PDFSimulator';
import { MarketingHub } from './components/MarketingHub';
import { CheckoutModal } from './components/CheckoutModal';
import { MessageCircle, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutDefaultPkg, setCheckoutDefaultPkg] = useState<string>('PREMIUM');

  const handleOpenCheckout = (pkgName?: string) => {
    if (pkgName) setCheckoutDefaultPkg(pkgName);
    setIsCheckoutOpen(true);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'landing':
        return <HeroLanding onOpenCheckout={handleOpenCheckout} setActiveTab={setActiveTab} />;
      case 'curriculum':
        return <CurriculumView onOpenCheckout={handleOpenCheckout} />;
      case 'exercises':
        return <ExerciseBrowser onOpenCheckout={handleOpenCheckout} />;
      case 'tutor':
        return <AIBacTutor />;
      case 'planner':
        return <RevisionPlanner />;
      case 'pdf-preview':
        return <PDFSimulator />;
      case 'marketing':
        return <MarketingHub />;
      default:
        return <HeroLanding onOpenCheckout={handleOpenCheckout} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans dir-rtl antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCheckout={() => handleOpenCheckout()}
      />

      {/* Main Content Area */}
      <main className="min-h-[calc(100vh-180px)]">
        {renderActiveView()}
      </main>

      {/* Global Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand column */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-400 p-0.5 shadow-lg">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-black text-emerald-400 text-sm">
                    BAC
                  </div>
                </div>
                <div>
                  <h3 className="font-black text-white text-base">أكاديمية التميز والنجاح DZ</h3>
                  <p className="text-xs text-amber-400 font-bold">Bac Excellence DZ 2027</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                العلامة الرقمية الأولى المخصصة لطلبة البكالوريا الجزائرية 2027 (شعبة رياضيات، تقني رياضي، علوم تجريبية). تجمع بين المنهجية الرسمية، 50 تمرينًا محوريًا أصليًا، ومساعد أستاذ الباك الذكي.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-2 text-xs">
              <span className="font-bold text-white block">أقسام المنصة:</span>
              <ul className="space-y-1.5">
                <li>
                  <button onClick={() => setActiveTab('landing')} className="hover:text-emerald-400 transition-colors">
                    الرئيسية وعروض الشراء
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('curriculum')} className="hover:text-emerald-400 transition-colors">
                    منهاج الدروس والملخصات
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('exercises')} className="hover:text-emerald-400 transition-colors">
                    حقيبة الـ 50 تمرينًا المحورية
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('tutor')} className="hover:text-emerald-400 transition-colors">
                    أستاذ البكالوريا الذكي (24/7)
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Contact & Support */}
            <div className="space-y-2 text-xs">
              <span className="font-bold text-white block">الدفع والدعم الفني:</span>
              <p className="text-slate-400">الدفع عبر Baridimob / CCP مع تسليم فوري عبر الواتساب.</p>
              <div className="pt-1">
                <a
                  href="https://wa.me/213656341707"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 font-bold hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>الواتساب: 0656341707</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© 2027 أكاديمية التميز والنجاح في البكالوريا الجزائرية. جميع الحقوق محفوظة.</p>
            <div className="flex items-center gap-1 text-slate-400">
              <span>صُنعت بعناية لطلبة الجزائر 🇩🇿</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-current inline" />
            </div>
          </div>
        </div>
      </footer>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        defaultPackageName={checkoutDefaultPkg}
      />
    </div>
  );
}

export default App;
