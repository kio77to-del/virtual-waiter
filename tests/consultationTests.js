import { testCases } from "./cases";
import { getConsultation } from "../engine/consultation";
import { runInference } from "../engine/inference";
import { rules } from "../knowledge/rules";

// Сравнение ожидаемой и фактической цепочки вывода.
function sameRules(actual, expected) {
    return JSON.stringify(actual.map(rule => rule.id)) ===
        JSON.stringify(expected);
}

export function runConsultationTests() {
    const results = [];
    const coveredRules = new Set();
    const coveredDishes = new Set();
    const budgets = ["низкая", "средняя", "высокая"];
    const prices = {
        D01: 1, D02: 3, D03: 2, D04: 1, D05: 2,
        D06: 2, D07: 1, D08: 2, D09: 3, D10: 1
    };

    for (let i = 0; i < testCases.length; i++) {
        const [steps, expectedDish, expectedRules] = testCases[i];

        for (let b = 0; b < budgets.length; b++) {
            const budget = budgets[b];
            const answers = [];
            const name = `Путь ${i + 1}, бюджет: ${budget}`;

            try {
                // Проходим консультацию с нуля, проверяя порядок вопросов.
                for (const [questionId, value] of steps) {
                    const state = getConsultation(answers, budget);
                    if (state.status !== "question" || state.question.id !== questionId) {
                        throw new Error(`Ожидался вопрос ${questionId}`);
                    }
                    const option = state.question.options.find(option => option.value === value);
                    if (!option) throw new Error(`Нет ответа ${value} в ${questionId}`);

                    answers.push({
                        questionId,
                        fact: state.question.fact,
                        value,
                        label: option.label
                    });
                }

                const state = getConsultation(answers, budget);
                let expectedStatus = "noResult";
                if (expectedDish !== null) {
                    expectedStatus = prices[expectedDish] <= b + 1
                        ? "result" : "budgetExceeded";
                }

                const passed = state.status === expectedStatus &&
                    (state.dish?.id ?? null) === expectedDish &&
                    sameRules(state.firedRules, expectedRules);

                if (passed) {
                    for (const rule of state.firedRules) coveredRules.add(rule.id);
                    if (state.status === "result") coveredDishes.add(state.dish.id);
                }

                results.push({ name, passed, expected: expectedStatus + " / " + (expectedDish ?? "—"),
                    actual: state.status + " / " + (state.dish?.id ?? "—"),
                    chain: state.firedRules.map(rule => rule.id).join(" → ") });
            } catch (error) {
                results.push({ name, passed: false, expected: "Корректный путь", actual: error.message, chain: "—" });
            }
        }
    }

    // Дополнительные независимые проверки механизма вывода и состояния.
    function check(name, test) {
        try {
            const passed = test();
            results.push({ name, passed, expected: "Условие выполнено", actual: passed ? "Выполнено" : "Не выполнено", chain: "—" });
        } catch (error) {
            results.push({ name, passed: false, expected: "Условие выполнено", actual: error.message, chain: "—" });
        }
    }

    const wokFacts = { hunger: "high", heaviness: "avoid", novelty: "careful", noveltyRisk: "low", noveltyProfile: "newTaste", noveltySpice: "moderate" };

    check("Обратный порядок правил", () => {
        const state = runInference(wokFacts, [...rules].reverse());
        return state.recommendation === "D08" && sameRules(state.firedRules, ["R01", "R04", "R06", "R08"]);
    });
    check("Недостаточно исходных фактов", () => {
        const state = runInference({ hunger: "high" });
        return state.recommendation === null && sameRules(state.firedRules, ["R01"]);
    });
    check("Исходные факты не изменяются", () => {
        const facts = { ...wokFacts };
        runInference(facts);
        return JSON.stringify(facts) === JSON.stringify(wokFacts);
    });
    check("Противоречивые заключения обнаруживаются", () => {
        const conflictingRules = [
            { id: "T01", conditions: {}, conclusion: { recommendation: "D01" } },
            { id: "T02", conditions: {}, conclusion: { recommendation: "D02" } }
        ];
        try { runInference({}, conflictingRules); }
        catch (error) { return error.message.includes("Противоречие"); }
        return false;
    });
    check("Возврат назад удаляет старую рекомендацию", () => {
        const answers = [
            { fact: "hunger", value: "medium" },
            { fact: "mediumProfile", value: "coldMild" },
            { fact: "coldTaste", value: "fishCream" }
        ];
        const before = getConsultation(answers);
        const after = getConsultation(answers.slice(0, -1));
        return before.dish?.id === "D09" && after.question?.id === "Q21" &&
            !Object.hasOwn(after.facts, "recommendation") && !after.firedRules.some(rule => rule.id === "R19");
    });
    check("Досрочное завершение и возобновление", () => {
        const answers = [{ fact: "hunger", value: "high" }];
        return getConsultation(answers, "высокая", true).status === "noResult" &&
            getConsultation(answers, "высокая", false).question?.id === "Q02";
    });
    check("Новая консультация", () => {
        const state = getConsultation([]);
        return state.question?.id === "Q01" && Object.keys(state.facts).length === 0 && state.firedRules.length === 0;
    });
    check("Все 35 правил достижимы", () => coveredRules.size === rules.length && rules.length === 35);
    check("Все 10 блюд достижимы", () => coveredDishes.size === 10);

    return { results, coveredRules: coveredRules.size, coveredDishes: coveredDishes.size };
}
