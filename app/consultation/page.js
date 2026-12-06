
"use client";

import { useState } from "react";
import Link from "next/link";

import {
    ArrowLeft,
    ArrowRight,
    RotateCcw,
    Wallet,
    BrainCircuit,
    Utensils,
    CheckCircle2,
    ChevronDown,
    Flame,
    Truck,
    CircleHelp,
    AlertCircle
} from "lucide-react";

import { getConsultation } from "@/engine/consultation";

export default function ConsultationPage() {

    const [answers, setAnswers] = useState([]);
    const [maxPrice, setMaxPrice] = useState("высокая");
    const [stopped, setStopped] = useState(false);

    const consultation = getConsultation(
        answers,
        maxPrice,
        stopped
    );

    const question = consultation.question;
    const dish = consultation.dish;


    // Получение ответа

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


    // Возврат назад

    function goBack() {

        if (stopped) {
            setStopped(false);
        } else {
            setAnswers((previousAnswers) =>
                previousAnswers.slice(0, -1)
            );
        }
    }


    // Новая консультация

    function restart() {
        setAnswers([]);
        setStopped(false);
    }


    return (
        <main className="container-main fade-in py-12 md:py-16">

            <div className="mx-auto max-w-3xl">

                {/* Заголовок страницы */}

                <div className="mb-10 text-center">

                    <p className="mb-3 text-xs font-semibold tracking-widest text-[var(--accent)]">
                        ПЕРСОНАЛЬНАЯ КОНСУЛЬТАЦИЯ
                    </p>

                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                        Чего вам хочется сегодня?
                    </h1>

                    <p className="text-[var(--muted)]">
                        Найдем блюдо, которое соответствует вашим желаниям.
                    </p>

                </div>


                {/* Выбор бюджета */}

                <section className="surface-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7eae3] text-[var(--accent)]">
                            <Wallet size={22} />
                        </div>

                        <div>

                            <label
                                htmlFor="budget"
                                className="font-semibold"
                            >
                                Ваш бюджет
                            </label>

                            <p className="mt-1 text-xs text-[var(--muted)]">
                                Максимальная ценовая категория
                            </p>

                        </div>

                    </div>

                    <select
                        id="budget"
                        value={maxPrice}
                        onChange={(event) =>
                            setMaxPrice(event.target.value)
                        }
                        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    >

                        <option value="низкая">
                            Экономный
                        </option>

                        <option value="средняя">
                            Средний
                        </option>

                        <option value="высокая">
                            Без ограничения
                        </option>

                    </select>

                </section>


                {/* Основная карточка консультации */}

                <section className="surface-card p-6 md:p-10">


                    {/* Экран вопроса */}

                    {consultation.status === "question" && (

                        <div
                            key={question.id}
                            className="fade-in"
                        >

                            <div className="mb-4 flex items-center justify-between">

                                <p className="text-xs font-semibold tracking-widest text-[var(--accent)]">
                                    ВОПРОС {String(
                                    answers.length + 1
                                ).padStart(2, "0")}
                                </p>

                                <p className="text-sm text-[var(--muted)]">
                                    До 4 вопросов
                                </p>

                            </div>


                            {/* Индикатор прохождения */}

                            <div className="mb-8 flex gap-2">

                                {[0, 1, 2, 3].map((step) => (

                                    <div
                                        key={step}
                                        className={`h-1 flex-1 rounded-full ${
                                            step <= answers.length
                                                ? "bg-[var(--accent)]"
                                                : "bg-[#eee8df]"
                                        }`}
                                    />

                                ))}

                            </div>


                            <h2 className="mb-3 text-3xl leading-tight font-bold">
                                {question.text}
                            </h2>

                            <p className="mb-7 text-sm text-[var(--muted)]">
                                Выберите наиболее подходящий вариант.
                            </p>


                            {/* Карточки ответов */}

                            <div className="space-y-3">

                                {question.options.map((option, index) => (

                                    <button
                                        key={option.value}
                                        onClick={() =>
                                            handleAnswer(option)
                                        }
                                        className="group flex w-full items-center gap-4 rounded-2xl border border-[var(--border)] p-4 text-left transition-all duration-200 hover:border-[var(--accent)] hover:bg-[#fcf5f0]"
                                    >

                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--background)] font-semibold text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">

                                            {String.fromCharCode(
                                                65 + index
                                            )}

                                        </span>

                                        <span className="flex-1 leading-relaxed">
                                            {option.label}
                                        </span>

                                        <ArrowRight
                                            size={19}
                                            className="shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                                        />

                                    </button>

                                ))}

                            </div>


                            {/* Неопределенный ответ */}

                            {question.id !== "Q01" && (

                                <button
                                    onClick={() => setStopped(true)}
                                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm text-[var(--muted)] hover:bg-[var(--background)]"
                                >
                                    <CircleHelp size={18} />
                                    Не знаю / завершить консультацию
                                </button>

                            )}

                        </div>
                    )}


                    {/* Экран успешной рекомендации */}

                    {consultation.status === "result" && (

                        <div className="fade-in">

                            <div className="mb-8 text-center">

                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#e8eee4] text-[var(--success)]">

                                    <CheckCircle2 size={32} />

                                </div>

                                <p className="mb-3 text-xs font-semibold tracking-widest text-[var(--success)]">
                                    РЕКОМЕНДАЦИЯ СФОРМИРОВАНА
                                </p>

                                <h2 className="text-3xl font-bold">
                                    Сегодня вам стоит попробовать
                                </h2>

                            </div>


                            {/* Пока вместо фотографии */}

                            <div className="mb-7 flex min-h-56 items-center justify-center rounded-2xl bg-[#eee5d9]">

                                <Utensils
                                    size={72}
                                    strokeWidth={1}
                                    className="text-[var(--accent)]"
                                />

                            </div>


                            <h2 className="mb-3 text-4xl font-bold">
                                {dish.name}
                            </h2>

                            <p className="mb-7 leading-relaxed text-[var(--muted)]">
                                {dish.description}
                            </p>


                            {/* Характеристики блюда */}

                            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

                                <div className="rounded-xl bg-[var(--background)] p-4 text-center">

                                    <Utensils
                                        size={24}
                                        className="mx-auto mb-2 text-[var(--accent)]"
                                    />

                                    <p className="text-xs text-[var(--muted)]">
                                        Сытность
                                    </p>

                                    <p className="mt-1 font-semibold capitalize">
                                        {dish.satiety}
                                    </p>

                                </div>

                                <div className="rounded-xl bg-[var(--background)] p-4 text-center">

                                    <Wallet
                                        size={24}
                                        className="mx-auto mb-2 text-[var(--accent)]"
                                    />

                                    <p className="text-xs text-[var(--muted)]">
                                        Стоимость
                                    </p>

                                    <p className="mt-1 font-semibold capitalize">
                                        {dish.price}
                                    </p>

                                </div>

                                <div className="rounded-xl bg-[var(--background)] p-4 text-center">

                                    <Flame
                                        size={24}
                                        className="mx-auto mb-2 text-[var(--accent)]"
                                    />

                                    <p className="text-xs text-[var(--muted)]">
                                        Температура
                                    </p>

                                    <p className="mt-1 font-semibold capitalize">
                                        {dish.temperature}
                                    </p>

                                </div>

                                <div className="rounded-xl bg-[var(--background)] p-4 text-center">

                                    <Truck
                                        size={24}
                                        className="mx-auto mb-2 text-[var(--accent)]"
                                    />

                                    <p className="text-xs text-[var(--muted)]">
                                        Устойчивость к доставке
                                    </p>

                                    <p className="mt-1 font-semibold capitalize">
                                        {dish.delivery}
                                    </p>

                                </div>

                            </div>


                            {/* Объяснение рекомендации */}

                            <div className="mt-8 border-t border-[var(--border)] pt-7">

                                <h3 className="mb-5 text-2xl font-bold">
                                    Почему именно это блюдо?
                                </h3>

                                <div className="space-y-4">

                                    {consultation.firedRules.map((rule) => (

                                        <div
                                            key={rule.id}
                                            className="flex items-start gap-3"
                                        >

                                            <CheckCircle2
                                                size={20}
                                                className="mt-1 shrink-0 text-[var(--success)]"
                                            />

                                            <p className="leading-relaxed text-[var(--muted)]">
                                                {rule.explanation}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>
                    )}


                    {/* Блюдо превышает бюджет */}

                    {consultation.status === "budgetExceeded" && (

                        <div className="fade-in py-8 text-center">

                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#f7eae3] text-[var(--accent)]">

                                <Wallet size={36} />

                            </div>

                            <h2 className="mb-4 text-3xl font-bold">
                                Блюдо не соответствует бюджету
                            </h2>

                            <p className="mb-3 leading-relaxed text-[var(--muted)]">
                                По вашим предпочтениям наиболее
                                подходящим вариантом в нашей модели
                                оказалось блюдо:
                            </p>

                            <p className="mb-5 font-serif text-2xl font-bold">
                                {dish.name}
                            </p>

                            <p className="leading-relaxed text-[var(--muted)]">
                                Его ценовая категория превышает
                                установленный бюджет.
                                Вы можете изменить бюджет
                                или пересмотреть свои ответы.
                            </p>

                        </div>
                    )}


                    {/* Консультация без результата */}

                    {consultation.status === "noResult" && (

                        <div className="fade-in py-8 text-center">

                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--background)] text-[var(--accent)]">

                                <AlertCircle size={36} />

                            </div>

                            <h2 className="mb-4 text-3xl font-bold">
                                Пока не удалось определиться
                            </h2>

                            <p className="leading-relaxed text-[var(--muted)]">
                                Полученной информации недостаточно
                                для обоснованной рекомендации.
                                Попробуйте пересмотреть свои ответы
                                или начните консультацию заново.
                            </p>

                        </div>
                    )}


                    {/* Кнопки управления */}

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">

                        <button
                            onClick={goBack}
                            disabled={
                                answers.length === 0 && !stopped
                            }
                            className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--accent)] disabled:opacity-30"
                        >
                            <ArrowLeft size={18} />
                            Назад
                        </button>

                        <button
                            onClick={restart}
                            className="flex items-center gap-2 text-sm font-medium text-[var(--accent)]"
                        >
                            <RotateCcw size={17} />
                            Начать заново
                        </button>

                    </div>

                </section>


                {/* Подробное объяснение логического вывода */}

                <details className="surface-card group mt-6">

                    <summary className="flex cursor-pointer list-none items-center gap-3 p-5 [&::-webkit-details-marker]:hidden">

                        <BrainCircuit
                            size={24}
                            className="text-[var(--accent)]"
                        />

                        <div className="flex-1">

                            <p className="font-semibold">
                                Как система принимает решение?
                            </p>

                            <p className="mt-1 text-xs text-[var(--muted)]">
                                Факты и история логического вывода
                            </p>

                        </div>

                        <ChevronDown
                            size={20}
                            className="text-[var(--muted)] transition-transform group-open:rotate-180"
                        />

                    </summary>


                    <div className="border-t border-[var(--border)] p-5">


                        {/* Исходные и производные факты */}

                        <div className="mb-6 grid gap-4 md:grid-cols-2">

                            <div>

                                <h3 className="mb-3 font-bold">
                                    Исходные факты
                                </h3>

                                <pre className="overflow-auto rounded-xl bg-[var(--background)] p-4 text-xs leading-relaxed">

                                    {JSON.stringify(
                                        consultation.initialFacts,
                                        null,
                                        2
                                    )}

                                </pre>

                            </div>

                            <div>

                                <h3 className="mb-3 font-bold">
                                    Рабочая память
                                </h3>

                                <pre className="overflow-auto rounded-xl bg-[var(--background)] p-4 text-xs leading-relaxed">

                                    {JSON.stringify(
                                        consultation.facts,
                                        null,
                                        2
                                    )}

                                </pre>

                            </div>

                        </div>


                        <h3 className="mb-4 font-bold">
                            Сработавшие продукционные правила
                        </h3>

                        {consultation.firedRules.length === 0 && (

                            <p className="text-sm text-[var(--muted)]">
                                Пока ни одно правило не сработало.
                            </p>

                        )}

                        <div className="space-y-3">

                            {consultation.firedRules.map((rule) => (

                                <div
                                    key={rule.id}
                                    className="rounded-xl bg-[var(--background)] p-4"
                                >

                                    <div className="mb-2 flex items-center gap-2">

                                        <span className="rounded-lg bg-[#f7eae3] px-3 py-1 text-sm font-bold text-[var(--accent)]">
                                            {rule.id}
                                        </span>

                                        <span className="text-xs text-[var(--success)]">
                                            Правило применено
                                        </span>

                                    </div>

                                    <p className="mb-3 text-sm leading-relaxed">
                                        {rule.explanation}
                                    </p>

                                    <p className="text-xs text-[var(--muted)]">
                                        Условия: {JSON.stringify(
                                        rule.conditions
                                    )}
                                    </p>

                                    <p className="mt-1 text-xs text-[var(--muted)]">
                                        Заключение: {JSON.stringify(
                                        rule.conclusion
                                    )}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                </details>


                {/* Нижняя часть страницы */}

                <p className="mt-8 text-center text-xs leading-relaxed text-[var(--muted)]">
                    Рекомендации основаны на экспертных знаниях.
                    Ценовые категории условны.
                    Пищевые ограничения и аллергии не учитываются.
                </p>

                <div className="mt-5 text-center">

                    <Link
                        href="/"
                        className="text-sm text-[var(--muted)] hover:text-[var(--accent)]"
                    >
                        Вернуться на главную
                    </Link>

                </div>

            </div>

        </main>
    );
}
