"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

type DemoQuestion = {
  topic: string;
  prompt: string;
  code?: string;
  options: string[];
  correct: number;
  explanation: string;
};

const QUESTIONS: DemoQuestion[] = [
  {
    topic: "Есептеу жүйелері",
    prompt: "Екілік жүйедегі 1011₂ саны ондық жүйеде неге тең?",
    options: ["9", "11", "13", "101"],
    correct: 1,
    explanation: "1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 8 + 0 + 2 + 1 = 11.",
  },
  {
    topic: "Python",
    prompt: "Бағдарлама экранға не шығарады?",
    code: "a = 17\nb = 5\nprint(a // b, a % b)",
    options: ["3.4 2", "3 2", "2 3", "3 5"],
    correct: 1,
    explanation: "// — бүтін бөлу (17 // 5 = 3), % — бөлгендегі қалдық (17 % 5 = 2).",
  },
  {
    topic: "Ақпаратты өлшеу",
    prompt: "1 Кбайт қанша битке тең?",
    options: ["1000", "1024", "8000", "8192"],
    correct: 3,
    explanation: "1 Кбайт = 1024 байт, 1 байт = 8 бит, демек 1024 · 8 = 8192 бит.",
  },
];

export function DemoQuestions() {
  const [answers, setAnswers] = useState<(number | null)[]>(
    QUESTIONS.map(() => null)
  );

  const answeredCount = answers.filter((a) => a !== null).length;
  const correctCount = answers.filter((a, i) => a === QUESTIONS[i].correct).length;

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-3">
        {QUESTIONS.map((q, qi) => {
          const selected = answers[qi];
          const isAnswered = selected !== null;
          return (
            <div
              key={q.prompt}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              <span className="w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                {q.topic}
              </span>
              <p className="mt-3 text-sm font-semibold text-foreground">{q.prompt}</p>
              {q.code && (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs text-foreground">
                  {q.code}
                </pre>
              )}
              <div className="mt-4 grid gap-2">
                {q.options.map((opt, oi) => {
                  const isCorrect = oi === q.correct;
                  const isSelected = oi === selected;
                  let style = "border-border hover:border-primary/50 hover:bg-muted";
                  if (isAnswered && isCorrect) style = "border-success bg-success/10";
                  else if (isAnswered && isSelected) style = "border-destructive bg-destructive/10";
                  else if (isAnswered) style = "border-border opacity-60";
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))
                      }
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && <CheckCircle2 className="h-4 w-4 text-success" />}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-destructive" />
                      )}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <p className="mt-3 rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {answeredCount === QUESTIONS.length && (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-secondary p-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm font-semibold text-foreground">
            Нәтижең: {correctCount} / {QUESTIONS.length}. Платформада әр тақырып бойынша
            ондаған осындай сұрақ бар.
          </p>
          <Link
            href="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-[#233FA5]"
          >
            Тегін жалғастыру
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
