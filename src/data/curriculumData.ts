import { ChapterData } from '../types';

export const mathsChapters: ChapterData[] = [
  {
    id: 'math-1',
    subject: 'maths',
    number: 1,
    titleAr: 'الدوال العددية: النهايات والاستمرارية والاشتقاق',
    titleFr: 'Fonctions Numériques : Limites, Continuité et Dérivabilité',
    summary: `دراسة سلوك الدوال العددية من خلال عين النهايات عند أطراف مجالات التعريف، واستنتاج المستقيمات المقاربة (Asymptotes)، ثم حساب المشتقة لدراسة التغيرات وتحديد قيم النهايات والقمم والمنحنيات المقاربة وترسيم جدول التغيرات Tableau de variations بشكل دقيق.`,
    methodSteps: [
      '1. Comprendre: حدد مجموعة التعريف Domaine de définition بدقة والقيود مثل المقامات والجذور واللوغاريتمات.',
      '2. Identifier: حدد حالات عدم التعيين (IND) الأربع: (+∞ - ∞), (0 × ∞), (0 / 0), (∞ / ∞).',
      '3. Choisir la méthode: اختر تقنية التفكيك (Factorisation, Conjugué, Taux de variation, Théorème des gendarmes).',
      '4. Appliquer: احسب المشتقة f\'(x) و ادرس إشارتها بعناية على المجال.',
      '5. Vérifier: تحقق من انسجام إشارة المشتقة مع اتجاه التغيرات في جدول التغيرات.',
      '6. Conclure: ارسم المنحنى البياني (Cf) بالاعتماد على المستقيمات المقاربة والمماسات.'
    ],
    essentialFormules: [
      { name: 'Dérivée de u/v', formula: "(u/v)' = (u'v - uv') / v²", note: 'حيث v(x) ≠ 0' },
      { name: 'Dérivée de f(g(x))', formula: "(f ∘ g)'(x) = g'(x) × f'(g(x))", note: 'مشتقة الدالة المركبة' },
      { name: 'Théorème des Valeurs Intermédiaires (TVI)', formula: "f(a) × f(b) < 0 ⇒ ∃ α ∈ ]a,b[, f(α) = 0", note: 'شرط الاستمرارية والتابعية المباشرة' }
    ],
    applicationExample: {
      problem: 'لتكن الدالة f المعرفة على ℝ\\{1} بـ: f(x) = (2x + 1) / (x - 1). احسب النهايات عند أطراف مجال التعريف وفسر النتائج هندسياً.',
      solution: `1. مجالات التعريف: Df = ]-∞, 1[ ∪ ]1, +∞[.
2. lim (x→+∞) f(x) = lim (x→+∞) (2x/x) = 2.
   فسير هندسي: المستقيم ذو المعادلة y = 2 مستقيم مقارب أفقي لـ (Cf) عند +∞ و -∞.
3. lim (x→1, x>1) (2x+1) = 3، والمقام (x-1) يتجه إلى 0+.
   بالتالي lim (x→1, x>1) f(x) = +∞.
   فسير هندسي: المستقيم ذو المعادلة x = 1 مستقيم مقارب عمودي لـ (Cf).`
    },
    traps: [
      'نسيان دراسة إشارة المقام عند حساب النهاية على يمين ويسار القيمة الممنوعة.',
      'الخلط بين معادلة المستقيم المقارب العمودي (x = a) والأفقي (y = b).',
      'إهمال شرط الاستمرارية والارتباك في إثبات وجود حل وحيد للمعادلة f(x) = 0 باستخدام TVI.'
    ],
    bacTips: [
      'في سؤال تثبيت وجود جذر α، تحقق أولاً من الاستمرارية والمونوتونية (Régularité) على المجال، ثم احسب f(a) و f(b).',
      'استخدم جدول التغيرات كمرجع مرئي دائم لتفادي أخطاء إشارة المشتقة.'
    ],
    miniTest: [
      {
        question: 'ما هي نتيجة lim (x→0) (sin(x) / x) ؟',
        options: ['0', '1', '+∞', 'غير موجودة'],
        answerIndex: 1,
        explanation: 'هذه نهاية شهيرة تستنتج بالكتلة أو حساب نسبة التغير Taux de variation عند 0.'
      },
      {
        question: 'إذا كانت f\'(x) > 0 على مجال I، فإن الدالة f تكون:',
        options: ['متناقصة تماماً', 'متزايدة تماماً', 'ثابتة', 'غير مستمرة'],
        answerIndex: 1,
        explanation: 'إشارة المشتقة الموجبة تماماً تعني أن الدالة متزايدة تماماً على المجال I.'
      }
    ],
    challenge: {
      title: 'تحدي البكالوريا: دراسة دالة صماء ونقطة الانعطاف',
      problem: 'لتكن f(x) = x + √(x² + 1). احسب lim (x→-∞) f(x) ثم بين أن المستقيم y = 0 مقارب عند -∞.',
      solution: `عند -∞ نقع في حالة عدم تعيين (-∞ + ∞).
نضرب ونقسم على المرافق (Conjugué):
f(x) = [ (x + √(x²+1)) (x - √(x²+1)) ] / [ x - √(x²+1) ]
f(x) = [ x² - (x² + 1) ] / [ x - |x|√(1 + 1/x²) ]
بما أن x < 0 فإن |x| = -x، إذن:
f(x) = -1 / [ x + x√(1 + 1/x²) ] = -1 / [ x (1 + √(1 + 1/x²)) ].
عند x → -∞، المقدار المقام يؤول إلى -∞ × 2 = -∞.
بالتالي lim (x→-∞) f(x) = 0.
إذن المستقيم y = 0 (محور الفواصل) مستقيم مقارب أفقي عند -∞.`
    }
  },
  {
    id: 'math-2',
    subject: 'maths',
    number: 2,
    titleAr: 'الدوال الأسية واللوغاريتمية',
    titleFr: 'Fonctions Exponentielles et Logarithmiques',
    summary: `الدوال الأسية exp(x) واللوغاريتمية ln(x) هما أساس مادة الرياضيات في البكالوريا. تمتاز الدالة الأسية بأنها موجبة تماماً ومشتقتها هي نفسها، بينما الدالة اللوغاريتمية هي الدالة العكسية للأسية ومجال تعريفها هو ]0, +∞[.`,
    methodSteps: [
      '1. Domain: بالنسبة لـ ln(u(x)) اشترط u(x) > 0. بالنسبة لـ exp(u(x)) فالمجال هو مجال تعريف u(x).',
      '2. Propriétés: استخدم خواص ln(ab) = ln(a) + ln(b) و exp(a+b) = exp(a)×exp(b).',
      '3. Limites Croissances Comparées: النهايات الشهيرة: lim (x→+∞) (e^x / x^n) = +∞ و lim (x→+∞) (ln(x) / x^n) = 0.',
      '4. Dérivation: (e^u)\' = u\' × e^u ، و [ln(u)]\' = u\' / u.'
    ],
    essentialFormules: [
      { name: 'Relation fondamentale', formula: "ln(e^x) = x  et  e^(ln x) = x (pour x > 0)", note: 'الدالة والعكسية' },
      { name: 'Dérivée de ln(u)', formula: "[ln(u(x))]' = u'(x) / u(x)", note: 'بشرط u(x) > 0' },
      { name: 'Croissance comparée', formula: "lim (x→0+) x^n ln(x) = 0", note: 'الغلابة للحدود الأسية والخطية' }
    ],
    applicationExample: {
      problem: 'حل في ℝ المعادلة: e^(2x) - 3 e^x + 2 = 0.',
      solution: `نضع المتغير المساعد X = e^x (مع X > 0).
تصبح المعادلة: X² - 3X + 2 = 0.
نحسب المميز Δ = (-3)² - 4(1)(2) = 9 - 8 = 1.
الحلول لـ X هما: X1 = (3-1)/2 = 1، و X2 = (3+1)/2 = 2.
نعود للمتغير الاصلي x:
1) e^x = 1 ⇒ x = ln(1) = 0.
2) e^x = 2 ⇒ x = ln(2).
مجموعة الحلول: S = {0, ln(2)}.`
    },
    traps: [
      'كتابة ln(a + b) = ln(a) + ln(b) وهذا خطأ فادح!',
      'نسيان أن e^x دائماً موجبة تماماً ولا يمكن أن تساوي عدداً سالباً أو صفراً.',
      'إهمال المجال عند تطبيق خواص اللوغاريتم مثل ln(x²) = 2 ln(x) التي تقتضي |x|.'
    ],
    bacTips: [
      'في تمارين البكالوريا المركبة، غالباً ما توجد دالة مساعدة g(x) لتحديد إشارة المشتقة f\'(x).',
      'تذكر دائماً أن exp(0) = 1 و ln(1) = 0 و ln(e) = 1.'
    ],
    miniTest: [
      {
        question: 'ما هو حل المعادلة ln(x) = 0 ؟',
        options: ['x = 0', 'x = 1', 'x = e', 'لا يوجد حل'],
        answerIndex: 1,
        explanation: 'ln(1) = 0 لأن e^0 = 1.'
      }
    ],
    challenge: {
      title: 'تحدي النهايات الشهيرة والتزايد المقارن',
      problem: 'احسب النهاية: lim (x→0+) x² ln(x + √x).',
      solution: `نعلم أن x + √x = √x (√x + 1).
إذن ln(x + √x) = ln(√x) + ln(√x + 1) = (1/2) ln(x) + ln(√x + 1).
عند التوزيع: x² ln(x + √x) = (1/2) x² ln(x) + x² ln(√x + 1).
نعلم أن lim (x→0+) x² ln(x) = 0 (تزايد مقارن).
و lim (x→0+) x² ln(√x + 1) = 0 × ln(1) = 0.
إذن النهاية الإجمالية تساوي 0.`
    }
  },
  {
    id: 'math-3',
    subject: 'maths',
    number: 3,
    titleAr: 'المتتاليات العددية والتراجع',
    titleFr: 'Suites Numériques et Raisonnement par Récurrence',
    summary: `دراسة المتتاليات العددية (Suites arithmetic et géométrique)، البرهان بالتراجع (Raisonnement par récurrence)، دراسة التقارب (Convergence) والاتجاه والتأطير.`,
    methodSteps: [
      '1. Récurrence: الخطوات الثلاث: (أ) التحقق بالنسبة لـ n0، (ب) فرض صحة P(n) وإثبات P(n+1)، (ج) الخاتمة.',
      '2. Monotonie: ادرس إشارة الفرق U(n+1) - U(n).',
      '3. Convergence: كل متتالية متزايدة ومحدودة من الأعلى هي متتالية متقاربة.'
    ],
    essentialFormules: [
      { name: 'Somme Suite Géométrique', formula: "S_n = u_0 × (1 - q^(n+1)) / (1 - q)", note: 'حيث q ≠ 1' },
      { name: 'Limite de q^n', formula: "Si -1 < q < 1 Alors lim q^n = 0", note: 'أساس التقارب' }
    ],
    applicationExample: {
      problem: 'لتكن المتتالية المعرفة بـ u0 = 2 و u(n+1) = 2 u(n) + 3. أثبت بالتراجع أن u(n) > 0 لكل n ∈ ℕ.',
      solution: `1. الخاصية P(n): "u(n) > 0".
2. من أجل n = 0: u0 = 2 > 0 (صحيحة).
3. نفرض أن u(n) > 0 ونبرهن أن u(n+1) > 0:
   لدينا u(n) > 0 ⇒ 2 u(n) > 0 ⇒ 2 u(n) + 3 > 3 > 0.
   إذن u(n+1) > 0 (صحيحة).
4. الخاتمة: حسب مبدأ البرهان بالتراجع، فإن u(n) > 0 لكل n ∈ ℕ.`
    },
    traps: ['الخطأ في عدد حدود المجموع Sn (عدد الحدود = دليل الحد الأخير - دليل الحد الأول + 1).'],
    bacTips: ['عند إثبات أن Vn متتالية هندسية، احسب V(n+1) واستخرج المكون Vn كعامل مشترك لتحديد الأساس q.'],
    miniTest: [
      {
        question: 'عدد حدود المجموع S = u3 + u4 + ... + u15 هو:',
        options: ['12', '13', '15', '11'],
        answerIndex: 1,
        explanation: 'عدد الحدود = 15 - 3 + 1 = 13 حداً.'
      }
    ],
    challenge: {
      title: 'تحدي المتتاليات المترابطة بالدوال',
      problem: 'إذا كانت u(n+1) = f(u(n)) وكانت f متزايدة و u1 > u0، أثبت بالراجع أن Un متزايدة.',
      solution: `نفرض P(n): u(n+1) ≥ u(n).
من أجل n=0: u1 ≥ u0 (محققة معطيات).
نفرض u(n+1) ≥ u(n). وبما أن f متزايدة فإن:
f(u(n+1)) ≥ f(u(n)) أي u(n+2) ≥ u(n+1).
إذن الخاصية صحيحة لكل n، والمتتالية متزايدة.`
    }
  },
  {
    id: 'math-4',
    subject: 'maths',
    number: 4,
    titleAr: 'الأعداد المركبة والهندسة في المستوى',
    titleFr: 'Nombres Complexes et Géométrie Plane',
    summary: `الشكل الجبري، الشكل المثلثي والشكل الأسي للعدد المركب. التحويلات النقطية (الانسحاب، التحاكي، الدوران)، وحساب أطوال وزوايا الأشكال الهندسية.`,
    methodSteps: [
      '1. Forme algébrique: z = a + ib.',
      '2. Forme trigonométrique: z = r (cos θ + i sin θ) حيث r = |z| و θ = arg(z).',
      '3. Forme exponentielle: z = r e^(iθ).'
    ],
    essentialFormules: [
      { name: 'Module', formula: "|z| = √(a² + b²)", note: 'الطول في المستوي المركب' },
      { name: 'Formule d Euler', formula: "e^(iθ) = cos θ + i sin θ", note: 'الربط بين الأسي والمثلثي' }
    ],
    applicationExample: {
      problem: 'اكتب العدد المركب z = 1 + i √3 على الشكل الأسي.',
      solution: `1. الطويلة: |z| = √(1² + (√3)²) = √(1 + 3) = √4 = 2.
2. العمدة θ: cos θ = 1/2 و sin θ = √3 / 2.
   إذن θ = π/3 [2π].
3. الشكل الأسي: z = 2 e^(i π/3).`
    },
    traps: ['نسيان التردد [2π] عند تحديد عمدة عدد مركب.'],
    bacTips: ['تذكر أن النسبة (zC - zA)/(zB - zA) تعطي طول وطبيعة المثلث ABC من خلال طويلتها وعمدتها.'],
    miniTest: [
      {
        question: 'طويلة العدد المركب z = 3 - 4i هي:',
        options: ['5', '7', '25', '-1'],
        answerIndex: 0,
        explanation: '|z| = √(3² + (-4)²) = √(9 + 16) = √25 = 5.'
      }
    ],
    challenge: {
      title: 'تحدي طبيعة المجموعات النقطية',
      problem: 'عين مجموعة النقاط M(z) بحيث: |z - 2 + i| = |z + 3i|.',
      solution: `نكتب المعادلة على الشكل: |z - (2 - i)| = |z - (-3i)|.
لتكن A النقطة ذات اللاحقة zA = 2 - i، و B النقطة ذات اللاحقة zB = -3i.
المعادلة تعني AM = BM.
إذن مجموعة النقاط M هي محور قطعة المستقيم [AB] (Médiatrice du segment [AB]).`
    }
  }
];

export const physicsChapters: ChapterData[] = [
  {
    id: 'phys-1',
    subject: 'physics',
    number: 1,
    titleAr: 'المتابعة الزمنية لتحول كيميائي في وسط مائي',
    titleFr: 'Suivi Temporel d un Transformation Chimique',
    summary: `دراسة سرعة التفاعل الكيميائي، تحديد المتفاعل المحد والتكافؤ، جدول التقدم Tableau d avancement، زمن نصف التفاعل t1/2 وعوامل التأثير (Moyenne de vitesse, Catalyseur, Température, Concentration).`,
    methodSteps: [
      '1. Tableau d avancement: أنشئ جدول التقدم بوحدات الموال (mol).',
      '2. Réactif limitant: احسب xmax مفترضاً كل متفاعل محد.',
      '3. Vitesse de réaction: v = (1/V) × (dx/dt) أو سرعة الاختفاء والتأكد من الميل.'
    ],
    essentialFormules: [
      { name: 'Vitesse volumique', formula: "v_vol = (1/V_tot) × (dx/dt)", note: 'الميل عند اللحظة t' },
      { name: 'Temps de demi-réaction t1/2', formula: "x(t1/2) = x_max / 2", note: 'زمن بلوغ نصف التقدم النهائي' }
    ],
    applicationExample: {
      problem: 'تفاعل كيميائي تقدمه الأقصى xmax = 10 mmol. حدد قيمة التقدم عند زمن نصف التفاعل t1/2.',
      solution: `تعريف زمن نصف التفاعل t1/2 هو الزمن اللازم ليبلغ التقدم نصف قيمته النهائية/القصوى.
x(t1/2) = xmax / 2 = 10 mmol / 2 = 5 mmol.
نقوم بالإسقاط على المنحنى البياني x = f(t) عند القيمة 5 mmol لنقرأ قيمة t1/2 على محور الأزمنة.`
    },
    traps: ['الخلط بين السرعة الحجمية للتفاعل والسرعة الحجمية لتشكل أو اختفاء نوع كيميائي.'],
    bacTips: ['تذكر دائماً تحويل الحجم Vtot إلى اللتر (L) للحصول على السرعة الحجمية بـ mol/(L·min).'],
    miniTest: [
      {
        question: 'عند درجة حرارة أعلى، فإن سرعة التفاعل الكيميائي عادة:',
        options: ['تزداد', 'تنخفض', 'تبقى ثابته', 'تتوقف'],
        answerIndex: 0,
        explanation: 'درجة الحرارة عامل حركي يرفع الطاقة الحركية للمتفاعلات وبالتالي تزداد سرعة التفاعل.'
      }
    ],
    challenge: {
      title: 'تحدي إثبات علاقة t1/2 بالناقلية G',
      problem: 'أثبت أن الناقلية G عند زمن t1/2 تحقق: G(t1/2) = (G0 + Gf) / 2.',
      solution: `لدينا الناقلية عبارة خطية من الشكل G(t) = a × x(t) + G0.
عند نهاية التفاعل: Gf = a × xmax + G0 ⇒ a × xmax = Gf - G0.
عند اللحظة t1/2: G(t1/2) = a × x(t1/2) + G0 = a × (xmax / 2) + G0.
بالتعويض: G(t1/2) = (Gf - G0)/2 + G0 = (Gf - G0 + 2G0)/2 = (G0 + Gf) / 2. وهو المطلوب.`
    }
  },
  {
    id: 'phys-2',
    subject: 'physics',
    number: 2,
    titleAr: 'الظواهر الكهربائية: الدارة RC والدارة RL',
    titleFr: 'Phénomènes Électriques : Circuits RC et RL',
    summary: `دراسة شحن وتفريغ المكثفة (Circuit RC)، وإقامة وتطبيق التيار في وشيعة (Circuit RL)، معادلات تفاضلية، ثوابت الزمن τ = RC و τ = L/R والطاقة المخزنة.`,
    methodSteps: [
      '1. Loi des mailles: قانون تجميع التوترات uR(t) + uC(t) = E.',
      '2. Équation différentielle: اكتب المعادلة التفاضلية بدلالة uC(t) أو q(t) أو i(t).',
      '3. Constante de temps τ: حدد τ بيانيا بمماس t=0 أو القيمة 0.63 E.'
    ],
    essentialFormules: [
      { name: 'Constante RC', formula: "τ = R × C", note: 'ثابت الزمن بالثواني (s)' },
      { name: 'Énergie condensateur', formula: "E_C = (1/2) C u_C²", note: 'الطاقة الكهربائية المخزنة' },
      { name: 'Constante RL', formula: "τ = L / R_tot", note: 'ثابت الزمن للوشيعة' }
    ],
    applicationExample: {
      problem: 'دارة RC تحوي ناقل أومي R = 1 kΩ ومكثفة C = 10 µF. احسب ثابت الزمن τ.',
      solution: `τ = R × C.
نحول الوحدات إلى الجملة الدولية:
R = 1 kΩ = 1000 Ω = 10³ Ω.
C = 10 µF = 10 × 10⁻⁶ F = 10⁻⁵ F.
τ = 10³ × 10⁻⁵ = 10⁻² s = 0.01 s = 10 ms.`
    },
    traps: ['نسيان تحويل الميكروفاراد (µF) والميلي هينري (mH) إلى الفاراد (F) والهينري (H).'],
    bacTips: ['عند t = τ في حالة الشحن يكون uC(τ) = 0.63 E، وفي التفريغ uC(τ) = 0.37 E.'],
    miniTest: [
      {
        question: 'وحدة ثابت الزمن τ هي:',
        options: ['الثانية (s)', 'الفولت (V)', 'الأوم (Ω)', 'الأمبير (A)'],
        answerIndex: 0,
        explanation: 'ثابت الزمن بالتحليل البعدي يملك بعد الزمن بالثواني.'
      }
    ],
    challenge: {
      title: 'تحدي المعادلة التفاضلية للتيار في التفريغ',
      problem: 'جد المعادلة التفاضلية للتيار i(t) أثناء تفريغ مكثفة عبر ناقل أومي R.',
      solution: `قانون تجميع التوترات: uR(t) + uC(t) = 0.
لدينا uR = R i(t) و i(t) = dq/dt = C (duC/dt).
نشتق قانون المجموع بالنسبة للزمن:
d(uR)/dt + d(uC)/dt = 0 ⇒ R (di/dt) + (1/C) i(t) = 0.
بالقسمة على R:
(di/dt) + (1 / RC) i(t) = 0. وهي المعادلة التفاضلية المطلوبة.`
    }
  },
  {
    id: 'phys-3',
    subject: 'physics',
    number: 3,
    titleAr: 'تطور جملة ميكانيكية: حركة الكواكب والأقمار والقذائف',
    titleFr: 'Mécanique : Mouvement des Satellites, Projectiles et Chute',
    summary: `قوانين نيوتن الثلاثة، قوانين كبلر الثلاثة، المرجع الهليومركزي والجيو مركزي، حركة القذائف في الحقل الثقالي الموحد والتكامل العددي.`,
    methodSteps: [
      '1. Référentiel: حدد الجملة والمرجع (Géocentrique / Héliocentrique / Terrestre).',
      '2. Bilan des forces: احصِ القوات الخارجية المطبقة (Poids, Attraction gravitationnelle...).',
      '3. 2ème Loi de Newton: Σ F_ext = m × a.'
    ],
    essentialFormules: [
      { name: 'Force d gravitation', formula: "F = G × (M × m) / r²", note: 'قانون الجذب العام لنيوتن' },
      { name: '3ème Loi de Kepler', formula: "T² / a³ = 4π² / (G M)", note: 'نسبة الدور للإنصف المحور' }
    ],
    applicationExample: {
      problem: 'قمر اصطناعي كتلته m يدور حول الأرض على ارتفاع h. اكتب عبارة سرعته المدارية v.',
      solution: `تطبيق القانون الثاني لنيوتن على القمر في المرجع الجيومركزي (المسار دائرية r = RT + h):
F_g = m a_n ⇒ G (M_E m) / r² = m (v² / r).
نختزل m و r:
v² = G M_E / r ⇒ v = √(G M_E / (R_T + h)).`
    },
    traps: ['الخلط بين نصف قطر الأرض RT ونصف قطر المدار r = RT + h.'],
    bacTips: ['تذكر أن الحركة الدائرية المنتظمة يكون فيها التسارع مماسياً معدوماً (at = 0) والناظمي an = v²/r.'],
    miniTest: [
      {
        question: 'المرجع المناسب لدراسة حركة الكواكب حول الشمس هو:',
        options: ['المرجع الجيومركزي', 'المرجع الهليومركزي', 'المرجع السطحي الأرضي', 'مرجع كبلر'],
        answerIndex: 1,
        explanation: 'المرجع الهليومركزي (مركزه الشمس) هو العطالي المعتمد لحركة كواكب المجموعة الشمسية.'
      }
    ],
    challenge: {
      title: 'تحدي المعادلة الزمانية للقذيفة وذروة المسار',
      problem: 'قذيفة تطلق بسرعة v0 وزاوية α. جد أقصى ارتفاع تصل إليه (الذروة H).',
      solution: `عند الذروة تكون السرعة الشاقولية vy(t) = 0.
لدينا vy(t) = -g t + v0 sin α = 0 ⇒ t_H = (v0 sin α) / g.
نعوض t_H في معادلة الارتفاع y(t) = -1/2 g t² + (v0 sin α) t:
y_H = -1/2 g (v0 sin α / g)² + (v0 sin α) (v0 sin α / g)
y_H = (v0² sin² α) / (2g). وهو أقصى ارتفاع للقذيفة.`
    }
  }
];
