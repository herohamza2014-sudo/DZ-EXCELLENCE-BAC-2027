import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, RefreshCw, AlertCircle, HelpCircle, BookOpen, Lightbulb } from 'lucide-react';
import { ChatMessage } from '../types';

export const AIBacTutor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `مرحباً بك! أنا **أستاذ التميز والنجاح الذكي** المساعد المخصص لبكالوريا الجزائر 2027 🇩🇿.

يمكنني مساعدتك في:
- تفكيك مسائل **الرياضيات** (الدوال، النهايات، المتتاليات، المركبة)
- حل تمارين **الفيزياء** (المتابعة الزمنية، الدارة RC/RL، الميكانيك)
- شرح طريقة التفكير والتعليل المنهجي المقبول في البكالوريا الرسمية.

اكتب سؤالك أو اختر أحد الأسئلة السريعة أدناه!`,
      timestamp: new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('الرياضيات');
  const [selectedChapter, setSelectedChapter] = useState<string>('الدوال العددية والنهايات');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const quickPrompts = [
    { label: 'كيف أفكك حالة عدم التعيين (+∞ - ∞) في الدوال الصماء؟', subject: 'الرياضيات', chapter: 'الدوال والاشتقاق' },
    { label: 'ما هي الطريقة المنهجية لإثبات أن المستقيم مقارب مائل y = ax + b؟', subject: 'الرياضيات', chapter: 'الدوال' },
    { label: 'كيف أحدد قيمة زمن نصف التفاعل t1/2 من منحنى الناقلية σ(t)؟', subject: 'الفيزياء', chapter: 'المتابعة الزمنية' },
    { label: 'اشرح لي طريقة إيجاد حل المعادلة التفاضلية للدارة RC في التفريغ.', subject: 'الفيزياء', chapter: 'الظواهر الكهربائية' }
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputQuery('');
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: textToSend,
          subject: selectedSubject,
          chapter: selectedChapter
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء الاتصال بالخادم');
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'عذراً، متعذر الاتصال بالأستاذ الذكي حالياً.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-amber-500 p-0.5 shadow-lg shadow-emerald-500/20 shrink-0">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white">أستاذ البكالوريا الذكي (AI Bac Tutor 24/7)</h2>
                <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-2 py-0.5 rounded font-bold">
                  Gemini Powered
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                طرح أي سؤال في الرياضيات أو الفيزياء واحصل على شرح منهجي تفصيلي بخطوات التفكير.
              </p>
            </div>
          </div>

          {/* Filters for subject/chapter */}
          <div className="flex items-center gap-2">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="الرياضيات">الرياضيات</option>
              <option value="الفيزياء">الفيزياء</option>
            </select>

            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="الدوال العددية والنهايات">الدوال والنهايات</option>
              <option value="المتتاليات العددية">المتتاليات</option>
              <option value="الأعداد المركبة">الأعداد المركبة</option>
              <option value="المتابعة الزمنية">المتابعة الزمنية</option>
              <option value="الظواهر الكهربائية">الدارة RC / RL</option>
              <option value="الميكانيك والأقمار">الميكانيك والأقمار</option>
            </select>
          </div>
        </div>

        {/* Quick Prompts */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            أسئلة نموذجية سريعة:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.label)}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-300 text-xs px-3.5 py-2 rounded-xl whitespace-nowrap transition-all cursor-pointer shadow-sm"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages Container */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 min-h-[420px] max-h-[550px] overflow-y-auto space-y-4 shadow-xl">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-emerald-600 text-white font-bold'
                  }`}
                >
                  {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                    isUser
                      ? 'bg-amber-500/10 border border-amber-500/30 text-amber-200 rounded-tr-none'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 border-b border-slate-800/60 pb-1 text-[11px] text-slate-400">
                    <span className="font-bold">{isUser ? 'أنت (الطالب)' : 'أستاذ البكالوريا الذكي'}</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className="whitespace-pre-wrap font-sans space-y-1">
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3 bg-slate-950 border border-emerald-500/30 p-4 rounded-2xl w-fit text-xs text-emerald-400 font-bold animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>الأستاذ الذكي يحلل السؤال وينسق خطوات التفكير...</span>
            </div>
          )}

          {errorMessage && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 p-4 rounded-2xl text-xs text-red-300 font-bold">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Query Input Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2.5 flex items-center gap-2 shadow-xl">
          <input
            type="text"
            placeholder="اكتب سؤالك في الرياضيات أو الفيزياء هنا (مثال: احسب نهاية f(x) عند +∞)..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="w-full bg-slate-950 text-white text-xs sm:text-sm rounded-xl px-4 py-3 border border-slate-800 focus:outline-none focus:border-emerald-500 transition-colors"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputQuery.trim()}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shrink-0 cursor-pointer shadow-md"
          >
            <span>إرسال</span>
            <Send className="w-4 h-4 dir-ltr" />
          </button>
        </div>
      </div>
    </div>
  );
};
