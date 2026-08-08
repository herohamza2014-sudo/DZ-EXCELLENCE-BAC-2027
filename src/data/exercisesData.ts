import { ExerciseItem } from '../types';

export const exercises50Vault: ExerciseItem[] = [
  // Mathematics Exercises
  {
    id: 'ex-m-01',
    code: 'EX-M01',
    title: 'دراسة دالة تناظرية وحساب المستقيمات المقاربة',
    titleFr: 'Étude d une fonction rationnelle et asymptotes',
    subject: 'maths',
    chapterId: 'math-1',
    chapterTitle: 'الدوال العددية والنهايات',
    level: 'easy',
    statement: `لتكن الدالة f المعرفة على ℝ\\{2} بـ: f(x) = (3x - 1) / (x - 2).
1. عين Df واكتبه على شكل اتحاد مجالات.
2. احسب نهايات الدالة f عند أطراف Df.
3. فسر النتائج هندسياً بتحديد معادلات المستقيمات المقاربة.
4. احسب المشتقة f'(x) وادرس إشارتها على Df.`,
    hints: [
      'استخدم القيمة الممنوعة x = 2.',
      'عند حساب النهايات عند ±∞ خذ أكبر حد على أكبر حد.',
      'مشتقة u/v هي (u\'v - uv\') / v².'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Comprendre - مجموعة التعريف',
        explanation: 'المقام x - 2 يجب أن يكون غير معدوم أي x ≠ 2. بالتالي Df = ]-∞, 2[ ∪ ]2, +∞[.'
      },
      {
        step: 2,
        title: 'Identifier & Appliquer - النهايات عند ±∞',
        explanation: 'lim (x→+∞) f(x) = lim (3x/x) = 3. و lim (x→-∞) f(x) = 3.',
        formula: 'y = 3 مستقيم مقارب أفقي عند +∞ و -∞'
      },
      {
        step: 3,
        title: 'Appliquer - النهايات عند القيمة الممنوعة x = 2',
        explanation: 'عند x→2 مع x > 2: البسط 3(2)-1 = 5 والمقام 0+. إذن lim f(x) = +∞.\nعند x→2 مع x < 2: البسط 5 والمقام 0-. إذن lim f(x) = -∞.',
        formula: 'x = 2 مستقيم مقارب عمودي'
      },
      {
        step: 4,
        title: 'Vérifier - حساب المشتقة وإشارتها',
        explanation: 'f\'(x) = [ 3(x - 2) - 1(3x - 1) ] / (x - 2)² = (3x - 6 - 3x + 1) / (x - 2)² = -5 / (x - 2)².\nبما أن البسط -5 سالب تماماً والمقام موجب تماماً، فإن f\'(x) < 0 على Df. الدالة متناقصة تماماً.',
        formula: "f'(x) = -5 / (x - 2)² < 0"
      }
    ],
    pièges: [
      'عدم كتابة إشارة 0+ و 0- عند المقام مما يسبب خلط إشارة اللانهاية.'
    ],
    astucesBac: 'الدالة التناظرية (ax+b)/(cx+d) دائماً مشتقتها لها إشارة ثابته تساوي إشارة المحدد ad - bc.'
  },
  {
    id: 'ex-m-02',
    code: 'EX-M02',
    title: 'تطبيق مبرهنة القيم المتوسطة TVI ونقطة الانعطاف',
    titleFr: 'Théorème des valeurs intermédiaires et point d inflexion',
    subject: 'maths',
    chapterId: 'math-1',
    chapterTitle: 'الدوال العددية والنهايات',
    level: 'medium',
    statement: `لتكن g(x) = x³ + 3x - 5 المعرفة على ℝ.
1. ادرس اتجاه تغير الدالة g وانسجامها على ℝ.
2. أثبت أن المعادلة g(x) = 0 تقبل حلاً وحيداً α في المجال ]1, 2[.
3. اعط حصراً لـ α بسعة 0.1.`,
    hints: [
      'احسب المشتقة g\'(x) واثبت أنها موجبة تماماً.',
      'تحقق من شروط TVI: الاستمرارية + الرتابة الشديدة + g(1)×g(2) < 0.'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Comprendre - دراسة تغيرات g',
        explanation: 'g\'(x) = 3x² + 3. بما أن x² ≥ 0 فإن 3x² + 3 ≥ 3 > 0 على ℝ.\nإذن الدالة g متزايدة تماماً ومستمرة على ℝ.'
      },
      {
        step: 2,
        title: 'Identifier - تطبيق TVI',
        explanation: 'الدالة g مستمرة ومتزايدة تماماً على المجال [1, 2].\nنحسب g(1) = 1³ + 3(1) - 5 = -1 < 0.\nنحسب g(2) = 2³ + 3(2) - 5 = 8 + 6 - 5 = 9 > 0.\nبما أن g(1) × g(2) < 0، فحسب مبرهنة القيم المتوسطة يفتح جذر وحيد α ∈ ]1, 2[ بحيث g(α) = 0.'
      },
      {
        step: 3,
        title: 'Appliquer - حصر α بالتنصيف',
        explanation: 'g(1.1) = -1.331 < 0\ng(1.2) = -0.328 < 0\ng(1.3) = 0.897 > 0\nبما أن g(1.2) < 0 و g(1.3) > 0 فإن: 1.2 < α < 1.3.'
      }
    ],
    pièges: [
      'نسيان ذكر شرط الرتابة الشديدة (Strictement monotone) المضمونة بالوحودية.'
    ],
    astucesBac: 'استخدم الحسبة التدريجية باستعمال الآلة الحاسبة بالتنصيف السريع لإيجاد الحصر بسرعة.'
  },
  {
    id: 'ex-m-03',
    code: 'EX-M03',
    title: 'بكالوريا سابق: معادلة تفاضلية أسية وتفكيك دوال',
    titleFr: 'Problème de synthèse sur la fonction Exponentielle (Bac Style)',
    subject: 'maths',
    chapterId: 'math-2',
    chapterTitle: 'الدوال الأسية واللوغاريتمية',
    level: 'bac',
    statement: `لتكن f(x) = (x - 1) e^x + 1 المعرفة على ℝ.
1. احسب نهايات f عند +∞ و -∞.
2. ادرس تغيرات f وشكل جدول التغيرات.
3. استنتج إشارة f(x) على ℝ.
4. بين أن المنحنى (Cf) يقبل نقطة انعطاف I يطلب تحديد إحداثياتها.`,
    hints: [
      'عند -∞ استخدم النهاية الشهيرة lim x e^x = 0.',
      'نقطة الانعطاف تتوافق مع انعدام المشتقة الثانية f\'\'(x) وتغير إشارتها.'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Noyau des limites',
        explanation: 'عند +∞: lim (x-1) = +∞ و lim e^x = +∞ ⇒ lim f(x) = +∞.\nعند -∞: f(x) = x e^x - e^x + 1. نعلم أن lim x e^x = 0 و lim e^x = 0. إذن lim f(x) = 1.'
      },
      {
        step: 2,
        title: 'Dérivation',
        explanation: 'f\'(x) = (1)e^x + (x-1)e^x = e^x (1 + x - 1) = x e^x.\nبما أن e^x > 0 تماماً، فإن إشارة f\'(x) هي نفس إشارة x.\n* x < 0 ⇒ f\'(x) < 0 (f متناقصة).\n* x > 0 ⇒ f\'(x) > 0 (f متزايدة).\nالقيمة الحدية الصغرى هي f(0) = (0-1)e^0 + 1 = -1 + 1 = 0.'
      },
      {
        step: 3,
        title: 'Inflexion',
        explanation: 'المشتقة الثانية f\'\'(x) = (x e^x)\' = 1 e^x + x e^x = (x + 1) e^x.\nf\'\'(x) تنعدم عند x = -1 وتغير إشارتها من السلب إلى الإيجاب.\nإذن I(-1, f(-1)) هي نقطة انعطاف حيث f(-1) = (-2)e⁻¹ + 1 = 1 - 2/e.'
      }
    ],
    pièges: ['الخطأ في اشتقاق الجداء u × v.'],
    astucesBac: 'إذا كانت القيمة الدنيا للدالة هي 0، فإن f(x) ≥ 0 لكل x ∈ ℝ.'
  },
  {
    id: 'ex-m-04',
    code: 'EX-M04',
    title: 'تحدي المتتاليات المركبة وحساب المجموع الأصلي',
    titleFr: 'Suite géométrique auxiliaire et calcul de somme complexe',
    subject: 'maths',
    chapterId: 'math-3',
    chapterTitle: 'المتتاليات العددية',
    level: 'advanced',
    statement: `نعتبر المتتالية u(n) المعرفة بـ u0 = 1 و u(n+1) = (1/3) u(n) + 2.
1. نضع v(n) = u(n) - 3. أثبت أن v(n) متتالية هندسية عين أساسها q وحدها الأول v0.
2. اكتب v(n) ثم u(n) بدلالة n.
3. احسب النهاية lim u(n).
4. احسب المجموع Sn = u0 + u1 + ... + un بدلالة n.`,
    hints: [
      'احسب v(n+1) واستبدل u(n+1) ثم استخرج v(n) كعامل مشترك.',
      'عبر عن u(k) = v(k) + 3 لحساب المجموع.'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Démonstration Suite Géométrique',
        explanation: 'v(n+1) = u(n+1) - 3 = (1/3) u(n) + 2 - 3 = (1/3) u(n) - 1.\nاستخراج (1/3) عامل مشترك:\nv(n+1) = (1/3) [ u(n) - 3 ] = (1/3) v(n).\nإذن (vn) متتالية هندسية أساسها q = 1/3 وحدها الأول v0 = u0 - 3 = 1 - 3 = -2.'
      },
      {
        step: 2,
        title: 'Expression de un',
        explanation: 'v(n) = v0 × q^n = -2 × (1/3)^n.\nبما أن v(n) = u(n) - 3 فإن u(n) = v(n) + 3 = 3 - 2(1/3)^n.'
      },
      {
        step: 3,
        title: 'Limite et Convergence',
        explanation: 'بما أن -1 < 1/3 < 1 فإن lim (1/3)^n = 0.\nبالتالي lim u(n) = 3 - 2(0) = 3. المتتالية متقاربة نحو 3.'
      },
      {
        step: 4,
        title: 'Calcul de Somme',
        explanation: 'Sn = (v0 + 3) + (v1 + 3) + ... + (vn + 3)\nSn = (v0 + v1 + ... + vn) + 3 × (n + 1)\nالمجموع الهندسي S\'n = v0 × [ 1 - q^(n+1) ] / (1 - q) = -2 × [ 1 - (1/3)^(n+1) ] / (2/3) = -3 [ 1 - (1/3)^(n+1) ].\nإذن Sn = -3 [ 1 - (1/3)^(n+1) ] + 3(n + 1).'
      }
    ],
    pièges: ['نسيان أن عدد حدود المجموع من 0 إلى n هو (n + 1) حداً وليست n حداً.'],
    astucesBac: 'تفبيك un لـ vn + 3 يسهل حساب المجاميع والحدود المرتطبة بالمتتاليات المساعدة.'
  },

  // Physics Exercises
  {
    id: 'ex-p-01',
    code: 'EX-P01',
    title: 'المتابعة الزمنية عن طريق قياس الناقلية النوعية σ',
    titleFr: 'Suivi temporel par conductimétrie',
    subject: 'physics',
    chapterId: 'phys-1',
    chapterTitle: 'المتابعة الزمنية لتحول كيميائي',
    level: 'medium',
    statement: `نتابع تحولاً كيميائياً تاماً في وسط مائي لحجم V = 100 mL بين هيدروكسيد الصوديوم (Na+ + HO-) وكلور الإيثيل.
الناقلية النوعية الابتدائية σ0 = 2.5 S/m، والنهائية σf = 0.9 S/m.
1. أثبت أن عبارة التقدم x(t) تبكُب على الشكل: x(t) = C × V × (σ0 - σ(t)) / (σ0 - σf).
2. عين قيمة زمن نصف التفاعل t1/2 بيانيا عند σ(t1/2).`,
    hints: [
      'عبر عن σ(t) بدلالة الشوارد المتبقية والناتجة باستخدام قانون كولروش.',
      'عند t1/2 يكون x(t1/2) = xmax / 2.'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Relation Conductivité - Avancement',
        explanation: 'نعلم أن الناقلية عبارة عن خطية بالنسبة لـ x(t):\nσ(t) = A - B x(t).\nعند t=0: x=0 ⇒ σ0 = A.\nعند t=tf: x=xmax ⇒ σf = A - B xmax ⇒ B xmax = σ0 - σf.\nبالتالي σ(t) = σ0 - (σ0 - σf) × (x(t) / xmax).\nإذن x(t) = xmax × (σ0 - σ(t)) / (σ0 - σf) وبما أن التفاعل تام فإن xmax = C × V.'
      },
      {
        step: 2,
        title: 'Calcul de σ à t1/2',
        explanation: 'عند t1/2 يكون x(t1/2) = xmax / 2.\nبالتعويض في العبارة:\nσ(t1/2) = σ0 - (σ0 - σf) × 1/2 = (σ0 + σf) / 2.\nσ(t1/2) = (2.5 + 0.9) / 2 = 3.4 / 2 = 1.7 S/m.\nبالإسقاط في المنحنى البياني σ = f(t) عند القيمة 1.7 S/m نجد قيمة t1/2.'
      }
    ],
    pièges: ['عدم تحويل الحجم إلى m³ عند التطبيق المباشر لقانون كولروش σ = Σ λi [Xi].'],
    astucesBac: 'إذا كانت الناقلية تناقصية فإن σ(t1/2) هي المنتصف الحسابي بين الابتدائية والنهائية.'
  },
  {
    id: 'ex-p-02',
    code: 'EX-P02',
    title: 'استجابة الدارة RC لدرجة توتر وشحن المكثفة',
    titleFr: 'Étude de la charge d un condensateur (Circuit RC)',
    subject: 'physics',
    chapterId: 'phys-2',
    chapterTitle: 'الظواهر الكهربائية',
    level: 'bac',
    statement: `دارة تحتوي على مولد مثالي للتوتر E = 10 V، ناقل أومي R = 2 kΩ ومكثفة غير مشحونة سعتها C.
1. بين تطبيق قانون تجميع التوترات أن المعادلة التفاضلية لـ uC(t) تكتب: (duC/dt) + (1/RC) uC = E / RC.
2. يتكون حل هذه المعادلة من الشكل uC(t) = A (1 - e^(-t/τ)). عين ثوابت A و τ.
3. إذا كان ثابت الزمن المقاس بيانيا τ = 4 ms، احسب سعة المكثفة C.`,
    hints: [
      'استخدم uR + uC = E مع i = C (duC/dt).',
      'عوض الحل المفترض ومشتقتة في المعادلة التفاضلية لإيجاد A و τ.'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Équation Différentielle',
        explanation: 'حسب قانون تجميع التوترات: uR(t) + uC(t) = E.\nنعلم أن uR = R i و i = C (duC/dt) ⇒ uR = RC (duC/dt).\nبالتعويض: RC (duC/dt) + uC(t) = E.\nبالقسمة على RC: (duC/dt) + (1/RC) uC(t) = E / RC.'
      },
      {
        step: 2,
        title: 'Identification des Constantes',
        explanation: 'نشتق الحل المفترض: duC/dt = (A/τ) e^(-t/τ).\nنعوض في المعادلة التفاضلية:\n(A/τ) e^(-t/τ) + (1/RC) [ A - A e^(-t/τ) ] = E / RC\nA e^(-t/τ) [ 1/τ - 1/RC ] + A/RC = E/RC.\nلكي تتحقق من أجل أي زمن t يجب أن يكون:\n1) 1/τ - 1/RC = 0 ⇒ τ = RC.\n2) A/RC = E/RC ⇒ A = E.'
      },
      {
        step: 3,
        title: 'Calcul de la Capacité C',
        explanation: 'τ = RC ⇒ C = τ / R.\nτ = 4 ms = 4 × 10⁻³ s.\nR = 2 kΩ = 2000 Ω = 2 × 10³ Ω.\nC = (4 × 10⁻³) / (2 × 10³) = 2 × 10⁻⁶ F = 2 µF.'
      }
    ],
    pièges: ['عدم تحويل الميلي ثانية ms إلى الثواني s الكفيل بتضخيم الحسابات.'],
    astucesBac: 'عند شحن المكثفة يبلغ التوتر uC 63% من القيمة العظمى E عند اللحظة t = τ.'
  },
  {
    id: 'ex-p-03',
    code: 'EX-P03',
    title: 'حركة قمر اصطناعي جيومستقر حول الأرض',
    titleFr: 'Mouvement d un satellite géostationnaire',
    subject: 'physics',
    chapterId: 'phys-3',
    chapterTitle: 'تطور جملة ميكانيكية',
    level: 'advanced',
    statement: `يدور قمر اصطناعي كتلته m وحركة دائرية منتظمة على ارتفاع h حول الأرض.
1. اذكر شروط القناة الجيومستقرة (Géostationnaire).
2. أثبت بتطبيق قانون نيوتن الثاني أن السرعة المدارية v تكتب: v = √(G M_E / (R_T + h)).
3. اكتب عبارة دور الحركة T وأثبت القانون الثالث لكبلر (T² / r³ = Cte).`,
    hints: [
      'الشروط الثلاثة للجيومستقر: المدار فوق خط الاستواء + الدوران بنفس اتجاه الأرض + الدور T ≈ 24h.',
      'التسارع الناظمي an = v² / r حيث r = RT + h.'
    ],
    stepByStepSolution: [
      {
        step: 1,
        title: 'Conditions du Satellite Géostationnaire',
        explanation: '1) يدور في مستوى خط الاستواء للأرض.\n2) يدور بنفس اتجاه دوران الأرض حول محورها (من الغرب إلى الشرق).\n3) دوره T يساوي دور دوران الأرض حول نفسها T_T ≈ 24h (86400 s).'
      },
      {
        step: 2,
        title: 'Loi de Newton & Vitesse',
        explanation: 'المرجع الجيومركزي عطالي. Force unique = Attraction gravitationnelle F_g.\nΣ F_ext = m a_n ⇒ G (M_E m) / r² = m (v² / r) حيث r = R_T + h.\nاختزال m و r يعطي: v² = G M_E / r ⇒ v = √(G M_E / (R_T + h)).'
      },
      {
        step: 3,
        title: '3ème Loi de Kepler',
        explanation: 'الدور T هو الزمن اللازم لإتمام دورة كاملة 2πr: T = 2πr / v.\nنربع الطرفين: T² = 4π² r² / v² = 4π² r² / (G M_E / r) = (4π² / G M_E) r³.\nإذن T² / r³ = 4π² / (G M_E) = ثابتة لا تعتمد إلا على كتلة الأرض M_E.'
      }
    ],
    pièges: ['إهمال إضافة نصف قطر الأرض RT إلى الارتفاع h.'],
    astucesBac: 'القانون الثالث لكبلر ينطبق على كل جسم يدور حول نفس المركز (الشمس للكواكب، والأرض للأقمار الاصطناعية).'
  }
];
