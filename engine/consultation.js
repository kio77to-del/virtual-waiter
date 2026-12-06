
import { questions } from "../knowledge/questions";
import { dishes } from "../knowledge/dishes";
import { checkConditions, runInference } from "./inference";


// Формирование исходных фактов из истории ответов
export function getInitialFacts(answers) {

    const facts = {};

    for (const answer of answers) {
        facts[answer.fact] = answer.value;
    }

    return facts;
}


// Поиск следующего доступного вопроса
export function getNextQuestion(facts) {

    for (const question of questions) {

        // Если ответ уже получен, пропускаем вопрос
        if (Object.hasOwn(facts, question.fact)) {
            continue;
        }

        // Проверяем условия доступности вопроса
        if (checkConditions(question.conditions, facts)) {
            return question;
        }
    }

    return null;
}


// Проверка соответствия ценовой категории
export function checkBudget(dish, maxPrice) {

    const prices = {
        "низкая": 1,
        "средняя": 2,
        "высокая": 3
    };

    return prices[dish.price] <= prices[maxPrice];
}


// Определение текущего состояния консультации
export function getConsultation(
    answers,
    maxPrice = "высокая",
    stopped = false
) {

    // Получаем исходные факты
    const initialFacts = getInitialFacts(answers);

    // Выполняем логический вывод
    const result = runInference(initialFacts);

    // Начальное состояние консультации
    const consultation = {
        status: "question",
        initialFacts: initialFacts,
        facts: result.facts,
        firedRules: result.firedRules,
        question: null,
        dish: null
    };

    // Пользователь завершил консультацию
    if (stopped) {

        consultation.status = "noResult";

        return consultation;
    }

    // Если механизм вывода получил рекомендацию
    if (result.recommendation !== null) {

        const dish = dishes.find(
            (dish) => dish.id === result.recommendation
        );

        if (!dish) {
            throw new Error("Рекомендуемое блюдо не найдено");
        }

        consultation.dish = dish;

        // Проверяем бюджет
        if (checkBudget(dish, maxPrice)) {

            consultation.status = "result";

        } else {

            consultation.status = "budgetExceeded";
        }

        return consultation;
    }

    // Если рекомендации еще нет, ищем следующий вопрос
    const question = getNextQuestion(result.facts);

    if (question) {

        consultation.question = question;

    } else {

        consultation.status = "noResult";
    }

    return consultation;
}
