import type { QuizQuestion } from "@/content/types";

// FNV-1a string hash
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// mulberry32 seeded random number generator
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function arrangeQuiz(
  lessonId: string,
  questions: QuizQuestion[],
): QuizQuestion[] {
  return questions.map((question, index) => {
    const random = seededRandom(hash(`${lessonId}#${index}`));
    const order = question.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return {
      ...question,
      options: order.map((i) => question.options[i]),
      correctIndex: order.indexOf(question.correctIndex),
    };
  });
}