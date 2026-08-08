export type SubjectType = 'maths' | 'physics';

export type DifficultyLevel = 'easy' | 'medium' | 'bac' | 'advanced';

export interface ExerciseStep {
  step: number;
  title: string;
  explanation: string;
  formula?: string;
}

export interface ExerciseItem {
  id: string;
  code: string;
  title: string;
  titleFr: string;
  subject: SubjectType;
  chapterId: string;
  chapterTitle: string;
  level: DifficultyLevel;
  statement: string;
  hints: string[];
  stepByStepSolution: ExerciseStep[];
  pièges: string[];
  astucesBac: string;
  status?: 'not_started' | 'solving' | 'completed';
}

export interface FormulaItem {
  name: string;
  formula: string;
  note?: string;
}

export interface ChapterData {
  id: string;
  subject: SubjectType;
  number: number;
  titleAr: string;
  titleFr: string;
  summary: string;
  methodSteps: string[];
  essentialFormules: FormulaItem[];
  applicationExample: {
    problem: string;
    solution: string;
  };
  traps: string[];
  bacTips: string[];
  miniTest: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }[];
  challenge: {
    title: string;
    problem: string;
    solution: string;
  };
}

export interface PricingPackage {
  id: string;
  name: string;
  nameAr: string;
  priceDZD: number;
  tagline: string;
  popular?: boolean;
  features: string[];
  includesBonus: boolean;
  ctaText: string;
}

export interface RevisionDay {
  day: number;
  week: number;
  subject: 'الرياضيات' | 'الفيزياء';
  topic: string;
  tasks: {
    id: string;
    label: string;
    done: boolean;
  }[];
  keyFormulas: string[];
}

export interface MarketingPost {
  id: string;
  platform: 'facebook' | 'tiktok' | 'reels' | 'stories';
  title: string;
  hook: string;
  body: string;
  callToAction: string;
  audioOrVisualCue?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface StudentWatermark {
  studentName: string;
  email: string;
  phone: string;
  orderId: string;
  wilaya: string;
}

export interface MarketOpportunityReport {
  problem: string[];
  idealCustomer: string;
  solution: string;
  valueProposition: string;
  proposedProduct: string;
  suggestedPricing: { package: string; price: string; description: string }[];
  salesChannel: string;
  launchStrategy: string;
  swotAnalysis: { strength: string; weakness: string; opportunity: string; threat: string };
  score: number;
}
