import React, { useState } from 'react';
import { 
  Share2, Copy, Check, MessageCircle, Flame, Star, Award, 
  BarChart2, FileText, Video, Eye, Send, Sparkles, ExternalLink
} from 'lucide-react';
import { marketOpportunityReport } from '../data/marketReport';
import { facebookPosts, launchStrategySteps, tiktokScripts } from '../data/marketingData';

export const MarketingHub: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'report' | 'facebook' | 'tiktok' | 'launch'>('report');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const whatsappNumber = '0656341707';

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
              <Share2 className="w-3.5 h-3.5" />
              <span>المركز التسويقي والاستراتيجي</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              استراتيجية الإطلاق والحملات الإعلانية
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              تقرير دراسة السوق، خطة الإطلاق لمدة 7 أيام، نصوص الفيسبوك، وسيناريوهات التيك توك الجاهزة للنشر.
            </p>
          </div>

          <a
            href={`https://wa.me/213656341707`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg flex items-center gap-2 cursor-pointer transition-all self-start md:self-center"
          >
            <MessageCircle className="w-4 h-4" />
            <span>رابط الواتساب المباشر: {whatsappNumber}</span>
          </a>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('report')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'report'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            1. تقرير دراسة السوق (Market Opportunity)
          </button>

          <button
            onClick={() => setActiveTab('launch')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'launch'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            2. خطة الإطلاق (7 أيام)
          </button>

          <button
            onClick={() => setActiveTab('facebook')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'facebook'
                ? 'bg-blue-600 text-white font-bold shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            3. منشورات الفيسبوك (Facebook Copy)
          </button>

          <button
            onClick={() => setActiveTab('tiktok')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'tiktok'
                ? 'bg-purple-600 text-white font-bold shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            4. أفكار وسيناريوهات TikTok / Reels
          </button>
        </div>

        {/* 1. MARKET OPPORTUNITY REPORT */}
        {activeTab === 'report' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded">
                    تقييم جاهزية المنتج: {marketOpportunityReport.score}/100
                  </span>
                  <h3 className="text-2xl font-black text-white mt-2">
                    Market Opportunity Report - بكالوريا الجزائر 2027
                  </h3>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 font-black text-2xl flex items-center justify-center border border-emerald-500/40">
                  96
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-2">
                  <span className="text-xs font-bold text-amber-400">العميل المثالي (Ideal Customer):</span>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {marketOpportunityReport.idealCustomer}
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-2">
                  <span className="text-xs font-bold text-emerald-400">عرض القيمة الفريد (Value Proposition):</span>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {marketOpportunityReport.valueProposition}
                  </p>
                </div>
              </div>

              {/* SWOT Matrix */}
              <div className="space-y-3">
                <h4 className="font-bold text-base text-white">مصفوفة التقييم الاستراتيجي (SWOT Analysis):</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl space-y-1">
                    <span className="font-bold text-emerald-400">نقاط القوة (Strengths):</span>
                    <p className="text-emerald-200">{marketOpportunityReport.swotAnalysis.strength}</p>
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl space-y-1">
                    <span className="font-bold text-amber-400">الفرص المتاحة (Opportunities):</span>
                    <p className="text-amber-200">{marketOpportunityReport.swotAnalysis.opportunity}</p>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-xl space-y-1">
                    <span className="font-bold text-blue-400">نقاط التحسين (Weaknesses):</span>
                    <p className="text-blue-200">{marketOpportunityReport.swotAnalysis.weakness}</p>
                  </div>

                  <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl space-y-1">
                    <span className="font-bold text-red-400">التحديات (Threats & Mitigation):</span>
                    <p className="text-red-200">{marketOpportunityReport.swotAnalysis.threat}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. LAUNCH STRATEGY */}
        {activeTab === 'launch' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {launchStrategySteps.map((step, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 shadow-lg hover:border-amber-500/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 font-bold text-sm flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                      {step.day}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-white">{step.focus}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.action}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. FACEBOOK POSTS */}
        {activeTab === 'facebook' && (
          <div className="space-y-6">
            {facebookPosts.map((post) => (
              <div key={post.id} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2.5 py-1 rounded">
                    {post.title}
                  </span>

                  <button
                    onClick={() => copyToClipboard(`${post.hook}\n\n${post.body}\n\n${post.callToAction}`, post.id)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                  >
                    {copiedId === post.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === post.id ? 'تم النسخ!' : 'نسخ النص كاملاً'}</span>
                  </button>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <p className="font-bold text-amber-300">{post.hook}</p>
                  <p>{post.body}</p>
                  <p className="text-emerald-400 font-bold">{post.callToAction}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. TIKTOK / REELS */}
        {activeTab === 'tiktok' && (
          <div className="space-y-6">
            {tiktokScripts.map((script) => (
              <div key={script.id} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2.5 py-1 rounded">
                    {script.title}
                  </span>

                  <button
                    onClick={() => copyToClipboard(`Hook: ${script.hook}\nBody: ${script.body}\nCTA: ${script.callToAction}`, script.id)}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                  >
                    {copiedId === script.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === script.id ? 'تم النسخ!' : 'نسخ السيناريو'}</span>
                  </button>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-200">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-xs font-bold text-amber-400">الخطاف الأول (Hook 0-3s):</span>
                    <p className="font-bold text-white text-sm">{script.hook}</p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-xs font-bold text-slate-400">التعليق الصوتي (Voiceover):</span>
                    <p className="whitespace-pre-wrap">{script.body}</p>
                  </div>

                  {script.audioOrVisualCue && (
                    <div className="bg-purple-950/30 border border-purple-500/30 p-4 rounded-xl text-purple-300 text-xs">
                      <span className="font-bold block">🎬 المشهد البصري الموصى به:</span>
                      <p>{script.audioOrVisualCue}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
