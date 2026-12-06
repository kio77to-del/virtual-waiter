
"use client";

import { useState } from "react";
import { getConsultation } from "@/engine/consultation";

export default function ConsultationPage() {

    const [answers, setAnswers] = useState([]);
    const [maxPrice, setMaxPrice] = useState("высокая");
    const [stopped, setStopped] = useState(false);

    // Получаем текущее состояние консультации
    const consultation = getConsultation(
        answers,
        maxPrice,
        stopped
    );

    const question = consultation.question;


    // Получение ответа пользователя
    function handleAnswer(option) {

        const answer = {
            questionId: question.id,
            fact: question.fact,
            value: option.value,
            label: option.label
        };

        setAnswers((previousAnswers) => [
            ...previousAnswers,
            answer
        ]);
    }


    // Возврат к предыдущему вопросу
    function goBack() {

        if (stopped) {

            setStopped(false);

        } else {

            setAnswers((previousAnswers) =>
                previousAnswers.slice(0, -1)
            );
        }
    }


    // Начало новой консультации
    function restart() {

        setAnswers([]);
        setStopped(false);
    }


    return (
        <main className="min-h-screen bg-gray-100 p-8 text-gray-900">

            <div className="mx-auto max-w-5xl">

                <h1 className="mb-2 text-3xl font-bold">
                    Виртуальный официант
                </h1>

                <p className="mb-6 text-gray-600">
                    Проверка работы консультации
                </p>


                {/* Выбор бюджета */}

                <section className="mb-6 rounded-lg border bg-white p-5">

                    <label className="mb-2 block font-bold">
                        Максимальная ценовая категория
                    </label>

                    <select
                        value={maxPrice}
                        onChange={(event) =>
                            setMaxPrice(event.target.value)
                        }
                        className="w-full rounded border p-3"
                    >
                        <option value="низкая">
                            Низкая
                        </option>

                        <option value="средняя">
                            Средняя
                        </option>

                        <option value="высокая">
                            Без ограничения
                        </option>
                    </select>

                </section>


                {/* Основная область консультации */}

                <section className="mb-6 rounded-lg border bg-white p-6">

                    {consultation.status === "question" && (

                        <div>

                            <p className="mb-2 text-sm text-gray-500">
                                Вопрос {answers.length + 1}
                                {" — "}
                                {question.id}
                            </p>

                            <h2 className="mb-6 text-2xl font-bold">
                                {question.text}
                            </h2>

                            <div className="space-y-3">

                                {question.options.map((option) => (

                                    <button
                                        key={option.value}
                                        onClick={() =>
                                            handleAnswer(option)
                                        }
                                        className="block w-full rounded-lg border p-4 text-left hover:bg-blue-50"
                                    >
                                        {option.label}
                                    </button>

                                ))}

                                {question.id !== "Q01" && (

                                    <button
                                        onClick={() => setStopped(true)}
                                        className="block w-full rounded-lg border p-4 text-gray-500 hover:bg-gray-100"
                                    >
                                        Не знаю / завершить консультацию
                                    </button>

                                )}

                            </div>

                        </div>
                    )}


                    {/* Успешная рекомендация */}

                    {consultation.status === "result" && (

                        <div>

                            <p className="mb-2 font-bold text-green-700">
                                Рекомендация сформирована
                            </p>

                            <h2 className="mb-3 text-3xl font-bold">
                                {consultation.dish.name}
                            </h2>

                            <p className="mb-4">
                                {consultation.dish.description}
                            </p>

                            <p>
                                Сытность: {consultation.dish.satiety}
                            </p>

                            <p>
                                Тяжесть: {consultation.dish.heaviness}
                            </p>

                            <p>
                                Стоимость: {consultation.dish.price}
                            </p>

                            <p>
                                Пригодность к доставке:
                                {" "}
                                {consultation.dish.delivery}
                            </p>

                        </div>
                    )}


                    {/* Превышение бюджета */}

                    {consultation.status === "budgetExceeded" && (

                        <div>

                            <h2 className="mb-3 text-2xl font-bold text-orange-700">
                                Блюдо не соответствует бюджету
                            </h2>

                            <p className="mb-2">
                                По вашим предпочтениям система определила:
                                {" "}
                                {consultation.dish.name}.
                            </p>

                            <p>
                                Однако ценовая категория этого блюда
                                превышает установленное ограничение.
                                Измените бюджет или пересмотрите ответы.
                            </p>

                        </div>
                    )}


                    {/* Завершение без рекомендации */}

                    {consultation.status === "noResult" && (

                        <div>

                            <h2 className="mb-3 text-2xl font-bold">
                                Недостаточно информации
                            </h2>

                            <p>
                                Не удалось сформировать обоснованную
                                рекомендацию. Вы можете вернуться назад
                                или начать консультацию заново.
                            </p>

                        </div>
                    )}


                    {/* Кнопки управления */}

                    <div className="mt-6 flex flex-wrap gap-3 border-t pt-5">

                        <button
                            onClick={goBack}
                            disabled={answers.length === 0 && !stopped}
                            className="rounded border px-5 py-3 hover:bg-gray-100 disabled:opacity-40"
                        >
                            Назад
                        </button>

                        <button
                            onClick={restart}
                            className="rounded bg-gray-800 px-5 py-3 text-white hover:bg-gray-700"
                        >
                            Начать заново
                        </button>

                    </div>

                </section>


                {/* Отладочная информация */}

                <section className="mb-6 grid gap-4 md:grid-cols-2">

                    <div className="rounded-lg border bg-white p-5">

                        <h2 className="mb-3 text-xl font-bold">
                            Исходные факты
                        </h2>

                        <pre className="overflow-auto rounded bg-gray-100 p-3 text-sm">
                            {JSON.stringify(
                                consultation.initialFacts,
                                null,
                                2
                            )}
                        </pre>

                    </div>

                    <div className="rounded-lg border bg-white p-5">

                        <h2 className="mb-3 text-xl font-bold">
                            Рабочая память
                        </h2>

                        <pre className="overflow-auto rounded bg-gray-100 p-3 text-sm">
                            {JSON.stringify(
                                consultation.facts,
                                null,
                                2
                            )}
                        </pre>

                    </div>

                </section>


                {/* История логического вывода */}

                <section className="rounded-lg border bg-white p-5">

                    <h2 className="mb-4 text-xl font-bold">
                        История логического вывода
                    </h2>

                    {consultation.firedRules.length === 0 && (
                        <p className="text-gray-500">
                            Пока ни одно правило не сработало.
                        </p>
                    )}

                    <div className="space-y-3">

                        {consultation.firedRules.map((rule) => (

                            <div
                                key={rule.id}
                                className="rounded border bg-gray-50 p-4"
                            >

                                <p className="mb-1 font-bold">
                                    {rule.id}
                                </p>

                                <p>{rule.explanation}</p>

                                <p className="mt-2 text-sm text-gray-500">
                                    Заключение:
                                    {" "}
                                    {JSON.stringify(rule.conclusion)}
                                </p>

                            </div>

                        ))}

                    </div>

                </section>

            </div>

        </main>
    );
}
