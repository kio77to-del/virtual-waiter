
import { dishes } from "@/knowledge/dishes";

export default function DishesPage() {
    return (
        <main className="container-main py-12">

            <h1 className="mb-3 text-4xl font-bold">
                База знаний о блюдах
            </h1>

            <p className="mb-8 text-[var(--muted)]">
                Количество блюд в базе знаний: {dishes.length}
            </p>

            <div className="surface-card overflow-x-auto">

                <table className="w-full border-collapse text-left text-sm">

                    <thead className="bg-[#eee5d9]">
                    <tr>
                        <th className="p-4">ID</th>
                        <th className="p-4">Блюдо</th>
                        <th className="p-4">Сытность</th>
                        <th className="p-4">Тяжесть</th>
                        <th className="p-4">Температура</th>
                        <th className="p-4">Стоимость</th>
                        <th className="p-4">Вкус</th>
                        <th className="p-4">Консистенция</th>
                        <th className="p-4">Новизна</th>
                        <th className="p-4">Доставка</th>
                    </tr>
                    </thead>

                    <tbody>
                    {dishes.map((dish) => (
                        <tr
                            key={dish.id}
                            className="border-t border-[var(--border)] hover:bg-[#f7f4ee]"
                        >
                            <td className="p-4 font-medium text-[var(--accent)]">
                                {dish.id}
                            </td>

                            <td className="p-4 font-semibold">
                                {dish.name}
                            </td>

                            <td className="p-4">
                                {dish.satiety}
                            </td>

                            <td className="p-4">
                                {dish.heaviness}
                            </td>

                            <td className="p-4">
                                {dish.temperature}
                            </td>

                            <td className="p-4">
                                {dish.price}
                            </td>

                            <td className="p-4">
                                {dish.taste.join(", ")}
                            </td>

                            <td className="p-4">
                                {dish.consistency}
                            </td>

                            <td className="p-4">
                                {dish.novelty}
                            </td>

                            <td className="p-4">
                                {dish.delivery}
                            </td>
                        </tr>
                    ))}
                    </tbody>

                </table>

            </div>

            <p className="mt-5 text-sm text-[var(--muted)]">
                Характеристики блюд являются условными экспертными
                оценками в рамках исследовательского прототипа.
            </p>

        </main>
    );
}
