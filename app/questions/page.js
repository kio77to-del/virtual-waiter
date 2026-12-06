import { questions } from "@/knowledge/questions";
import { rules } from "@/knowledge/rules";

export default function QuestionsPage() {
    let optionsCount = 0;
    for (const question of questions) optionsCount += question.options.length;

    return (
        <main className="container-main py-12">
            <h1 className="mb-3 text-4xl font-bold">База вопросов</h1>
            <p className="mb-2 text-[var(--muted)]">Количество вопросов: {questions.length}. Вариантов: {optionsCount}.</p>
            <p className="mb-8 text-[var(--muted)]">Ответ добавляет исходный факт. Правило может сработать сразу или после получения других фактов.</p>
            <div className="space-y-4">
                {questions.map(question => (
                    <section key={question.id} className="surface-card p-5">
                        <h2 className="mb-3 text-xl font-bold">{question.id}. {question.text}</h2>
                        <p className="mb-1 text-sm text-[var(--muted)]">Условия: {JSON.stringify(question.conditions)}</p>
                        <p className="mb-4 text-sm text-[var(--muted)]">Исходный факт: {question.fact}</p>
                        <div className="space-y-2">
                            {question.options.map(option => {
                                const relatedRules = rules.filter(rule => rule.conditions[question.fact] === option.value);
                                const nextQuestions = questions.filter(next => next.conditions[question.fact] === option.value);
                                return (
                                    <div key={option.value} className="rounded-xl bg-[var(--background)] p-3">
                                        <p>{option.label}</p>
                                        <p className="mt-1 text-sm text-[var(--muted)]">{question.fact}: {option.value}</p>
                                        <p className="mt-1 text-sm">Связанные правила: {relatedRules.map(rule => rule.id).join(", ") || "—"}</p>
                                        <p className="mt-1 text-sm">Связанные уточнения: {nextQuestions.map(next => next.id).join(", ") || "—"}</p>
                                        {relatedRules.length === 0 && nextQuestions.length === 0 && (
                                            <p className="mt-1 text-sm text-[var(--muted)]">Сам по себе этот ответ не ведёт к рекомендации.</p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    );
}
