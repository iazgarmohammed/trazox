import type { LevelSlug } from "@/lib/learning-levels";
import type { Faq } from "./faqs";

export type FormulaVariable = { symbol: string; meaning: string };
export type ExampleStep = { label: string; detail: string };
export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; style: "bullet" | "number"; items: string[] }
  | {
      type: "formula";
      name: string;
      expression: string;
      variables: FormulaVariable[];
    }
  | {
      type: "example";
      title: string;
      scenario: string;
      steps: ExampleStep[];
      interpretation: string;
    }
  | {
      type: "callout";
      tone: "info" | "warning";
      title?: string;
      text: string;
    }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    };

export type LessonSection = {
  heading: string;
  blocks: ContentBlock[];
};

export type GlossaryTerm = { term: string; definition: string };

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Lesson = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  level: LevelSlug;
  module: string;
  order: number;
  published: boolean;
  reviewedBy?: string;
  updatedAt: string;
  objectives: string[];
  sections: LessonSection[];
  terminology: GlossaryTerm[];
  commonMistakes: string[];
  keyTakeaways: string[];
  quiz: QuizQuestion[];
  faqs: Faq[];
  related: string[];
};