import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "أكاديمية التميز والنجاح في البكالوريا 2027 DZ",
      version: "1.0.0",
      whatsapp: "0656341707"
    });
  });

  // AI Tutor endpoint
  app.post("/api/ai-tutor", async (req, res) => {
    try {
      const { question, subject, chapter } = req.body;

      if (!question) {
        return res.status(400).json({ error: "الرجاء كتابة السؤال أو المسألة" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "مفتاح GEMINI_API_KEY غير متوفر. يرجى إضافته في إعدادات التطبيق."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const systemPrompt = `
أنت أستاذ خبير وموجه متمرس في البكالوريا الجزائرية (شعبة رياضيات وتكنيك رياضي وعلوم تجريبية).
اسمك: "أستاذ التميز والنجاح الذكي" - علامة أكاديمية التميز والنجاح DZ 2027.

مهمتك:
1. الإجابة على استفسار التلميذ في مادة ${subject || "الرياضيات والفيزياء"} ضمن فصل ${chapter || "عام"}.
2. تقديم الشرح بأسلوب تعليمي مبسط يجمع بين العربية الفصحى الواضحة والفرنسية التعليمية الجزائرية المستعملة في الثانويات (مثال: Domaine de définition, Limites, Dérivabilité, Intégrale, Mouvement, RL/RC...).
3. اتباع خطوات التفكير المنهاجي السليمة:
   - Comprendre (فهم المعطيات والمطلوب)
   - Identifier (تحديد القوانين والمفاهيم المحورية)
   - Choisir la méthode (إستراتيجية الحل خطوة بخطوة)
   - Appliquer (التطبيق العددي والرياضياتي الدقيق)
   - Vérifique (التحقق من صحة النتيجة)
   - Pièges à éviter (الأخطاء الشائعة المحتملة في البكالوريا)
4. إعطاء نصائح موجهة للامتحان (Astuces Bac).

تنسيق الإجابة: استخدم تنسيق Markdown واضح ومقسم بعناوين وقوائم.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: question,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      const reply = response.text || "لم يتم استرجاع الإجابة. يرجى المحاولة مرة أخرى.";
      return res.json({ reply });
    } catch (err: any) {
      console.error("AI Tutor Error:", err);
      return res.status(500).json({
        error: "حدث خطأ أثناء الاتصال بمساعد الذكاء الاصطناعي: " + (err.message || "خطأ غير معروف")
      });
    }
  });

  // Order formatting endpoint for WhatsApp integration
  app.post("/api/order-whatsapp", (req, res) => {
    const { packageName, price, studentName, studentPhone, wilaya } = req.body;
    const phoneNum = "213656341707";
    
    const message = `السلام عليكم ورحمة الله،
أنا الطالب(ة): ${studentName || "طالب بكالوريا"}
من ولاية: ${wilaya || "الجزائر"}
رقم الهاتف: ${studentPhone || "06xxxxxx"}

🎯 أريد طلب الحقيبة الرقمية: *${packageName || "PREMIUM - العرض الاحترافي"}*
💰 السعر: *${price || "3800 DA"}*

يرجى تزويدي بمعلومات الدفع عبر Baridimob / CCP لتأكيد الطلب وتلقي الكتيب الرقمي فوراً.
شكراً لكم!`;

    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNum}?text=${encodedMsg}`;

    res.json({ whatsappUrl, message });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
