
import { questions } from "@/knowledge/questions";
import { rules } from "@/knowledge/rules";

export default function QuestionsPage() {

    let optionsCount = 0;

    for (const question of questions) {
        optionsCount += question.options.length;
    }

    return (
        <main className="min-h-screen bg-gray-100 p-8 text-gray-900">

            <h1 className="mb-2 text-3xl font-bold">
                База вопросов
            </h1>

            <p className="text-gray-600">
                Количество вопросов: {questions.length}
            </p>

            <p className="mb-6 text-gray-600">
                Количество вариантов ответа: {optionsCount}
            </p>

            <div className="space-y-4">

                {questions.map((question) => (

                    <div
                        key={question.id}
                        className="rounded-lg border bg-white p-5"
                    >

                        <h2 className="mb-3 text-xl font-bold">
                            {question.id}. {question.text}
                        </h2>

                        <p className="mb-1 text-sm text-gray-600">
                            Условия доступности:
                            {" "}
                            {JSON.stringify(question.conditions)}
                        </p>

                        <p className="mb-4 text-sm text-gray-600">
                            Получаемый факт: {question.fact}
                        </p>

                        <div className="space-y-2">

                            {question.options.map((option) => {

                                const facts = {
                                    ...question.conditions,
                                    [question.fact]: option.value
                                };

                                const matchingRules = rules.filter(
                                    (rule) => {

                                        for (const key in rule.conditions) {
                                            if (
                                                facts[key] !==
                                                rule.conditions[key]
                                            ) {
                                                return false;
                                            }
                                        }

                                        return true;
                                    }
                                );

                                const isUnknownBranch =
                                    question.id === "Q01" &&
                                    option.value === "unknown";

                                return (
                                    <div
                                        key={option.value}
                                        className="rounded border bg-gray-50 p-3"
                                    >

                                        <p>{option.label}</p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            {question.fact}: {option.value}
                                        </p>

                                        <p className="mt-1 text-sm font-bold">

                                            {matchingRules.length > 0
                                                ? matchingRules
                                                    .map((rule) => rule.id)
                                                    .join(", ")
                                                : isUnknownBranch
                                                    ? "Переход к ветви D"
                                                    : "Ошибка: правило не найдено"
                                            }

                                        </p>

                                    </div>
                                );
                            })}

                        </div>

                    </div>
                ))}

            </div>

        </main>
    );
}
