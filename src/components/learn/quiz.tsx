"use client";

import { useId, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { QuizQuestion } from "@/content/types";
import { cn } from "@/lib/utils";

const LETTERS = "ABCDE";

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );

  const answered = answers.filter((answer) => answer !== null).length;
  const correct = answers.filter(
    (answer, index) => answer === questions[index].correctIndex,
  ).length;
  const finished = answered === questions.length;

  function choose(question: number, option: number) {
    setAnswers((current) =>
      current[question] !== null
        ? current
        : current.map((value, index) => (index === question ? option : value)),
    );
  }

  function reset() {
    setAnswers(questions.map(() => null));
    rootRef.current?.focus();
  }

  return (
    <div ref={rootRef} tabIndex={-1} className="space-y-6">
      <p className="text-sm text-muted">
        Select an answer to see the explanation. Your answers are not saved.
      </p>

      <ol className="space-y-6">
        {questions.map((question, qi) => {
          const selected = answers[qi];
          const isAnswered = selected !== null;
          const labelId = `${baseId}-q${qi}`;

          return (
            <li key={qi} className="rounded-2xl border bg-surface p-5 sm:p-6">
              <p id={labelId} className="leading-relaxed font-semibold">
                <span className="mr-2 text-primary tabular-nums">{qi + 1}.</span>
                {question.question}
              </p>

              <div
                role="group"
                aria-labelledby={labelId}
                className="mt-4 space-y-2"
              >
                {question.options.map((option, oi) => {
                  const isSelected = selected === oi;
                  const isCorrect = oi === question.correctIndex;
                  return (
                    <button
                      key={oi}
                      type="button"
                      aria-disabled={isAnswered}
                      onClick={() => choose(qi, oi)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition-colors",
                        !isAnswered &&
                          "cursor-pointer hover:border-primary/60 hover:bg-surface-hover",
                        isAnswered && isCorrect && "border-primary bg-primary/10",
                        isAnswered &&
                          isSelected &&
                          !isCorrect &&
                          "border-amber-500/60 bg-amber-500/10",
                        isAnswered && !isCorrect && !isSelected && "opacity-60",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold"
                      >
                        {LETTERS[oi]}
                      </span>
                      <span className="flex-1">{option}</span>
                      {isAnswered && isCorrect && (
                        <>
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span className="sr-only">Correct answer</span>
                        </>
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <>
                          <X
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-amber-400"
                          />
                          <span className="sr-only">Your answer, incorrect</span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite" className="mt-4">
                {isAnswered && (
                  <div className="text-sm leading-relaxed">
                    <p
                      className={cn(
                        "font-semibold",
                        selected === question.correctIndex
                          ? "text-primary"
                          : "text-amber-400",
                      )}
                    >
                      {selected === question.correctIndex
                        ? "Correct."
                        : `Not quite. The correct answer is ${LETTERS[question.correctIndex]}.`}
                    </p>
                    <p className="mt-1 text-muted">{question.explanation}</p>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4">
        <p role="status" className="font-semibold">
          {finished
            ? `You scored ${correct} of ${questions.length}.`
            : `${answered} of ${questions.length} answered`}
        </p>
        {finished && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border bg-surface px-4 text-sm font-semibold transition-colors hover:border-primary/60"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Try again
          </button>
        )}
      </div>
    </div>
  );
}