import React from 'react';
import { GraduationCap, BookOpen, MessageCircle, Sparkles, CheckSquare, FileText, Share2, Flame } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCheckout: (packageName?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenCheckout }) => {
  const whatsappNumber = '0656341707';
  const whatsappUrl = `https://wa.me/213656341707?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن حقيبة التميز والنجاح لبكالوريا 2027')}`;

  const navItems = [
    { id: 'landing', label: 'الرئيسية والعروض', icon: Flame },
    { id: 'curriculum', label: 'المنهاج والدروس', icon: BookOpen },
    { id: 'exercises', label: '50 تمرينًا محوريًا', icon: CheckSquare },
    { id: 'tutor', label: 'أستاذ البكالوريا الذكي', icon: Sparkles },
    { id: 'planner', label: 'خطة المراجعة (30 يوم)', icon: GraduationCap },
    { id: 'pdf-preview', label: 'معاينة الكتيب الرقمي', icon: FileText },
    { id: 'marketing', label: 'المركز التسويقي', icon: Share2 }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800 text-white shadow-lg">
      {/* Top Notice Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 py-1.5 px-4 text-xs font-medium text-center text-white flex items-center justify-center gap-2">
        <span className="bg-amber-400 text-slate-950 font-bold px-2.5 py-0.5 rounded-full text-[11px]">
          تحديث بكالوريا 2027 🇩🇿
        </span>
        <span className="hidden sm:inline">الحقيبة الرقمية الشاملة في الرياضيات والفيزياء لشعبتي الرياضيات والتكنيك رياضي</span>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-amber-300 hover:text-white underline font-bold transition-colors mr-2"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>الواتساب: {whatsappNumber}</span>
        </a>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div 
          onClick={() => setActiveTab('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-400 p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-base sm:text-lg text-white tracking-tight">
                أكاديمية <span className="text-emerald-400">التميز والنجاح</span>
              </h1>
              <span className="text-[10px] font-extrabold text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2 py-0.5 rounded-full">
                DZ 2027
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              المنصة الرقمية المتكاملة لطلبة البكالوريا الجزائرية
            </p>
          </div>
        </div>

        {/* Quick CTAs */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-semibold transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">الواتساب:</span> {whatsappNumber}
          </a>

          <button
            onClick={() => onOpenCheckout('PREMIUM')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs sm:text-sm transition-all shadow-md shadow-amber-500/20 hover:scale-105 cursor-pointer"
          >
            <Flame className="w-4 h-4 fill-current" />
            <span>طلب الحقيبة</span>
          </button>
        </div>
      </div>

      {/* Nav Tabs Bar */}
      <nav className="bg-slate-950/90 border-t border-slate-800/80 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
