import React, { useState } from 'react';
import { X, CheckCircle2, MessageCircle, Zap, ShieldCheck, Phone, User, MapPin, Copy, Check } from 'lucide-react';
import { pricingPackages } from '../data/marketingData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPackageName?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, defaultPackageName }) => {
  if (!isOpen) return null;

  const [selectedPackage, setSelectedPackage] = useState<string>(
    defaultPackageName || 'PREMIUM'
  );
  const [studentName, setStudentName] = useState<string>('');
  const [studentPhone, setStudentPhone] = useState<string>('');
  const [wilaya, setWilaya] = useState<string>('16 - الجزائر العاصمة');
  const [copiedRip, setCopiedRip] = useState<boolean>(false);

  const currentPkg = pricingPackages.find(p => p.name === selectedPackage) || pricingPackages[2];

  const baridimobRip = '0079999900587113367';
  const ccpNumber = '005871133 Clé 67';
  const whatsappNum = '213656341707';

  const handleOrderWhatsApp = () => {
    const message = `السلام عليكم ورحمة الله وبركاته،
أريد طلب الكتيب والحقيبة الرقمية لبكالوريا 2027 🇩🇿:

🎯 العرض المختار: *${currentPkg.name} - ${currentPkg.nameAr}*
💰 السعر: *${currentPkg.priceDZD} DA*

👤 اسم الطالب(ة): ${studentName || "طالب بكالوريا"}
📱 رقم الهاتف: ${studentPhone || "06xxxxxx"}
📍 الولاية: ${wilaya}

يرجى إرسال تفاصيل تحويل Baridimob / CCP لتأكيد الطلب وتلقي رابط التنزيل والبصمة المائية فوراً.`;

    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  const copyRip = () => {
    navigator.clipboard.writeText(baridimobRip);
    setCopiedRip(true);
    setTimeout(() => setCopiedRip(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-950 border border-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>طلب الكتيب والحقيبة الرقمية لبكالوريا 2027</span>
          </div>
          <h3 className="text-2xl font-black text-white">
            تأكيد الطلب والدفع المباشر
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            أدخل معلوماتك للربط الفوري واستلام الملفات عبر الواتساب.
          </p>
        </div>

        {/* Package Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300 block">اختر العرض المناسب لك:</label>
          <div className="grid grid-cols-3 gap-2">
            {pricingPackages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.name)}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  selectedPackage === pkg.name
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold ring-1 ring-emerald-500/40'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="text-xs block font-bold">{pkg.name}</span>
                <span className="text-xs text-amber-400 font-extrabold">{pkg.priceDZD} DA</span>
              </button>
            ))}
          </div>
        </div>

        {/* Student Form Inputs */}
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="space-y-1">
            <label className="text-slate-300 font-medium block">اسمك الكامل:</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
              <input
                type="text"
                placeholder="أدخل اسم الطالب(ة)..."
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pr-10 pl-4 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-medium block">رقم الواتساب / الهاتف:</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
              <input
                type="text"
                placeholder="06xxxxxx أو 07xxxxxx"
                value={studentPhone}
                onChange={(e) => setStudentPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pr-10 pl-4 text-white focus:outline-none focus:border-emerald-500 dir-ltr text-right"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-medium block">الولاية:</label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
              <input
                type="text"
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pr-10 pl-4 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Baridimob / CCP details */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400">معلومات الحساب للتحويل المالي:</span>
            <button
              onClick={copyRip}
              className="text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              {copiedRip ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedRip ? 'تم نسخ RIP!' : 'نسخ رقم RIP'}</span>
            </button>
          </div>

          <div className="space-y-1 text-slate-300 font-mono dir-ltr text-left bg-slate-900 p-3 rounded-xl border border-slate-800">
            <div><strong>Baridimob RIP:</strong> {baridimobRip}</div>
            <div><strong>CCP:</strong> {ccpNumber}</div>
            <div><strong>Nom:</strong> HAMZA HERO / ACADÉMIE EXCELLENCE DZ</div>
          </div>
        </div>

        {/* Submit Order via WhatsApp */}
        <button
          onClick={handleOrderWhatsApp}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span>تأكيد الطلب وإرسال الوصل للواتساب المباشر</span>
        </button>

        <p className="text-[11px] text-slate-500 text-center">
          بمجرد النقر، سيتم نقلك مباشرة لحساب الواتساب (0656341707) مع الرسالة المجهزة لتأكيد الدفع واستلام الحقيبة.
        </p>
      </div>
    </div>
  );
};
