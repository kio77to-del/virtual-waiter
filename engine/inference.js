import { rules } from "../knowledge/rules";

// Проверка выполнения всех условий
export function checkConditions(conditions, facts) {

    for (const key in conditions) {

        if (facts[key] !== conditions[key]) {
            return false;
        }
    }

    return true;
}


// Механизм прямого продукционного вывода
export function runInference(initialFacts, ruleBase = rules) {

    // Рабочая память
    const facts = { ...initialFacts };

    // История сработавших правил
    const firedRules = [];

    // Список идентификаторов примененных правил
    const appliedRules = [];

    let changed = true;

    // Выполняем вывод, пока появляются новые факты
    while (changed) {

        changed = false;

        // Перебираем все правила базы знаний
        for (const rule of ruleBase) {

            // Пропускаем уже примененные правила
            if (appliedRules.includes(rule.id)) {
                continue;
            }

            // Проверяем условия правила
            if (!checkConditions(rule.conditions, facts)) {
                continue;
            }

            // Проверяем заключение на противоречия
            for (const key in rule.conclusion) {

                if (
                    Object.hasOwn(facts, key) &&
                    facts[key] !== rule.conclusion[key]
                ) {
                    throw new Error(
                        `Противоречие при применении ${rule.id}: ${key}`
                    );
                }
            }

            // Добавляем заключение в рабочую память
            for (const key in rule.conclusion) {

                if (!Object.hasOwn(facts, key)) {

                    facts[key] = rule.conclusion[key];

                    changed = true;
                }
            }

            // Запоминаем примененное правило
            appliedRules.push(rule.id);

            // Сохраняем информацию для объяснения вывода
            firedRules.push({
                id: rule.id,
                conditions: { ...rule.conditions },
                conclusion: { ...rule.conclusion },
                explanation: rule.explanation
            });
        }
    }

    // Возвращаем результат логического вывода
    return {
        facts: facts,
        firedRules: firedRules,
        recommendation: facts.recommendation ?? null
    };
}