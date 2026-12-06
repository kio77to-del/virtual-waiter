
import { runInference } from "@/engine/inference";
import { dishes } from "@/knowledge/dishes";
import { rules } from "@/knowledge/rules";

export default function InferencePage() {

    const tests = [
        {
            name: "Сытность без тяжести и умеренная новизна",
            initialFacts: {
                hunger: "high",
                heaviness: "avoid",
                novelty: "careful",
                noveltyProfile: "newTaste"
            },
            expectedDish: "D08",
            expectedRules: ["R01", "R04", "R06", "R08"]
        },
        {
            name: "Экономия и сохранение качества доставки",
            initialFacts: {
                hunger: "high",
                heaviness: "allow",
                economy: "save",
                deliveryProfile: "qualityPriority"
            },
            expectedDish: "D07",
            expectedRules: ["R01", "R05", "R12", "R14"]
        },
        {
            name: "Умеренный голод и яркий вкус",
            initialFacts: {
                hunger: "medium",
                mediumProfile: "warm",
                warmTaste: "intense",
                intenseProfile: "brightWithoutHeavyMeal"
            },
            expectedDish: "D02",
            expectedRules: ["R02", "R18", "R22", "R23"]
        },
        {
            name: "Неопределенная степень голода",
            initialFacts: {
                hunger: "unknown",
                unknownProfile: "warmLight"
            },
            expectedDish: "D01",
            expectedRules: ["R34"]
        },
        {
            name: "Недостаточно информации",
            initialFacts: {
                hunger: "high"
            },
            expectedDish: null,
            expectedRules: ["R01"]
        },
        {
            name: "Обратный порядок правил",
            initialFacts: {
                hunger: "high",
                heaviness: "avoid",
                novelty: "careful",
                noveltyProfile: "newTaste"
            },
            expectedDish: "D08",
            expectedRules: ["R01", "R04", "R06", "R08"],
            reverseRules: true
        }
    ];

    const results = [];

    let passedCount = 0;

    // Выполняем тестовые консультации
    for (const test of tests) {

        let ruleBase = rules;

        if (test.reverseRules) {
            ruleBase = [...rules].reverse();
        }

        const result = runInference(
            test.initialFacts,
            ruleBase
        );

        const actualRules = [];

        for (const rule of result.firedRules) {
            actualRules.push(rule.id);
        }

        const passed =
            result.recommendation === test.expectedDish &&
            JSON.stringify(actualRules) ===
            JSON.stringify(test.expectedRules);

        if (passed) {
            passedCount++;
        }

        results.push({
            test: test,
            result: result,
            passed: passed
        });
    }

    return (
        <main className="min-h-screen bg-gray-100 p-8 text-gray-900">

            <h1 className="mb-2 text-3xl font-bold">
                Проверка механизма логического вывода
            </h1>

            <p className="mb-6 text-lg">
                Пройдено тестов: {passedCount} из {tests.length}
            </p>

            <div className="space-y-6">

                {results.map((item, index) => {

                    const dish = dishes.find(
                        (dish) =>
                            dish.id === item.result.recommendation
                    );

                    return (
                        <section
                            key={index}
                            className="rounded-lg border bg-white p-6"
                        >

                            <h2 className="mb-2 text-xl font-bold">
                                Тест {index + 1}. {item.test.name}
                            </h2>

                            <p
                                className={
                                    item.passed
                                        ? "mb-4 font-bold text-green-700"
                                        : "mb-4 font-bold text-red-700"
                                }
                            >
                                {item.passed
                                    ? "Тест пройден"
                                    : "Тест не пройден"}
                            </p>

                            <div className="grid gap-4 md:grid-cols-2">

                                <div>
                                    <h3 className="mb-2 font-bold">
                                        Исходные факты
                                    </h3>

                                    <pre className="overflow-auto rounded bg-gray-100 p-3 text-sm">
                                        {JSON.stringify(
                                            item.test.initialFacts,
                                            null,
                                            2
                                        )}
                                    </pre>
                                </div>

                                <div>
                                    <h3 className="mb-2 font-bold">
                                        Рабочая память после вывода
                                    </h3>

                                    <pre className="overflow-auto rounded bg-gray-100 p-3 text-sm">
                                        {JSON.stringify(
                                            item.result.facts,
                                            null,
                                            2
                                        )}
                                    </pre>
                                </div>

                            </div>

                            <h3 className="mb-2 mt-4 font-bold">
                                Сработавшие правила
                            </h3>

                            <div className="space-y-2">

                                {item.result.firedRules.map((rule) => (

                                    <div
                                        key={rule.id}
                                        className="rounded border bg-gray-50 p-3"
                                    >

                                        <p className="font-bold">
                                            {rule.id}
                                        </p>

                                        <p>{rule.explanation}</p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            Заключение:
                                            {" "}
                                            {JSON.stringify(rule.conclusion)}
                                        </p>

                                    </div>

                                ))}

                            </div>

                            <div className="mt-4 rounded bg-gray-100 p-4">

                                <p className="font-bold">
                                    Результат:
                                    {" "}
                                    {dish
                                        ? dish.name
                                        : "Рекомендация пока не сформирована"}
                                </p>

                                <p className="mt-2 text-sm text-gray-600">
                                    Ожидаемое блюдо:
                                    {" "}
                                    {item.test.expectedDish ?? "Нет"}
                                </p>

                                <p className="text-sm text-gray-600">
                                    Ожидаемая цепочка:
                                    {" "}
                                    {item.test.expectedRules.join(" → ")}
                                </p>

                            </div>

                        </section>
                    );
                })}

            </div>

        </main>
    );
}
