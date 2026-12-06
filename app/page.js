
import Link from "next/link";
import {
    ArrowRight,
    Utensils,
    MessageCircle,
    BrainCircuit,
    Clock
} from "lucide-react";

import { dishes } from "@/knowledge/dishes";
import { rules } from "@/knowledge/rules";

export default function Home() {

    const steps = [
        {
            icon: MessageCircle,
            title: "Расскажите о желаниях",
            description: "Ответьте на несколько вопросов о голоде, вкусах и текущих предпочтениях."
        },
        {
            icon: BrainCircuit,
            title: "Доверьтесь эксперту",
            description: "Система проанализирует ваши ответы и применит экспертные знания."
        },
        {
            icon: Utensils,
            title: "Получите рекомендацию",
            description: "Узнайте, какое блюдо вам подходит и почему система выбрала именно его."
        }
    ];

    return (
        <main className="fade-in">

            {/* Главный экран */}

            <section className="container-main py-16 lg:py-24">

                <div className="grid items-center gap-12 lg:grid-cols-2">

                    <div>

                        <p className="mb-5 text-xs font-semibold tracking-widest text-[var(--accent)]">
                            ВАШ ПЕРСОНАЛЬНЫЙ ПОМОЩНИК
                        </p>

                        <h1 className="mb-6 text-5xl leading-tight font-bold md:text-6xl">
                            Не знаете,
                            <br />
                            что заказать?
                        </h1>

                        <p className="mb-8 max-w-lg text-lg leading-relaxed text-[var(--muted)]">
                            Иногда выбрать блюдо сложнее, чем кажется.
                            Ответьте на несколько вопросов,
                            и виртуальный официант поможет
                            разобраться в ваших желаниях.
                        </p>

                        <div className="flex flex-wrap gap-3">

                            <Link
                                href="/consultation"
                                className="button-primary"
                            >
                                Подобрать блюдо
                                <ArrowRight size={20} />
                            </Link>

                            <Link
                                href="#about"
                                className="button-secondary"
                            >
                                Как это работает
                            </Link>

                        </div>

                        <div className="mt-6 flex items-center gap-2 text-sm text-[var(--muted)]">
                            <Clock size={16} />
                            Всего несколько простых вопросов
                        </div>

                    </div>


                    {/* Область будущей фотографии */}

                    <div className="relative flex min-h-96 items-center justify-center overflow-hidden rounded-[32px] bg-[#e8d9c8] p-10">

                        <div className="text-center">

                            <Utensils
                                size={80}
                                strokeWidth={1}
                                className="mx-auto mb-6 text-[var(--accent)]"
                            />

                            <p className="font-serif text-3xl">
                                Хорошая еда.
                            </p>

                            <p className="mt-2 font-serif text-3xl">
                                Правильный выбор.
                            </p>

                        </div>

                    </div>

                </div>


                {/* Информация о системе */}

                <div className="mt-16 grid grid-cols-3 gap-3 border-y border-[var(--border)] py-8 text-center">

                    <div>
                        <p className="font-serif text-4xl text-[var(--accent)]">
                            {dishes.length}
                        </p>

                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Разных блюд
                        </p>
                    </div>

                    <div>
                        <p className="font-serif text-4xl text-[var(--accent)]">
                            {rules.length}
                        </p>

                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Экспертных правил
                        </p>
                    </div>

                    <div>
                        <p className="font-serif text-4xl text-[var(--accent)]">
                            1–4
                        </p>

                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Вопроса
                        </p>
                    </div>

                </div>

            </section>


            {/* Как работает система */}

            <section
                id="about"
                className="container-main scroll-mt-8 pb-20"
            >

                <div className="mb-10 text-center">

                    <p className="mb-3 text-xs font-semibold tracking-widest text-[var(--accent)]">
                        ПРОСТО И ПОНЯТНО
                    </p>

                    <h2 className="mb-4 text-4xl font-bold">
                        Как это работает?
                    </h2>

                    <p className="mx-auto max-w-xl leading-relaxed text-[var(--muted)]">
                        Вам не нужно изучать большое меню.
                        Система сама поможет сузить выбор.
                    </p>

                </div>

                <div className="grid gap-5 md:grid-cols-3">

                    {steps.map((step, index) => {

                        const Icon = step.icon;

                        return (
                            <article
                                key={index}
                                className="surface-card p-7"
                            >

                                <div className="mb-5 flex items-center justify-between">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7eae3] text-[var(--accent)]">
                                        <Icon size={28} />
                                    </div>

                                    <span className="font-serif text-3xl text-[#c8beb0]">
                                        0{index + 1}
                                    </span>

                                </div>

                                <h3 className="mb-3 text-xl font-bold">
                                    {step.title}
                                </h3>

                                <p className="leading-relaxed text-[var(--muted)]">
                                    {step.description}
                                </p>

                            </article>
                        );
                    })}

                </div>

            </section>


            {/* Заключительный призыв */}

            <section className="container-main pb-20">

                <div className="rounded-3xl bg-[#eee5d9] px-8 py-12 text-center">

                    <h2 className="mb-4 text-3xl font-bold">
                        Давайте выберем что-нибудь вкусное
                    </h2>

                    <p className="mb-6 text-[var(--muted)]">
                        Начните консультацию и получите персональную рекомендацию.
                    </p>

                    <Link
                        href="/consultation"
                        className="button-primary"
                    >
                        Начать консультацию
                        <ArrowRight size={20} />
                    </Link>

                </div>

            </section>

        </main>
    );
}
