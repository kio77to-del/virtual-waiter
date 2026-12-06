
import { rules } from "@/knowledge/rules";
import { dishes } from "@/knowledge/dishes";

export default function RulesPage() {
    return (
        <main className="min-h-screen bg-gray-100 p-8 text-gray-900">

            <h1 className="mb-2 text-3xl font-bold">
                Продукционная база знаний
            </h1>

            <p className="mb-6 text-gray-600">
                Количество продукционных правил: {rules.length}
            </p>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white text-left">

                    <thead className="bg-gray-200">
                    <tr>
                        <th className="border p-3">Правило</th>
                        <th className="border p-3">Условия</th>
                        <th className="border p-3">Заключение</th>
                        <th className="border p-3">Объяснение</th>
                    </tr>
                    </thead>

                    <tbody>
                    {rules.map((rule) => {

                        let conclusion = JSON.stringify(rule.conclusion);

                        if (rule.conclusion.recommendation) {
                            const dish = dishes.find(
                                (dish) => dish.id === rule.conclusion.recommendation
                            );

                            if (dish) {
                                conclusion = dish.name;
                            } else {
                                conclusion = "Ошибка: блюдо не найдено";
                            }
                        }

                        return (
                            <tr key={rule.id}>
                                <td className="border p-3 font-bold">
                                    {rule.id}
                                </td>

                                <td className="border p-3">
                                        <pre className="whitespace-pre-wrap">
                                            {JSON.stringify(rule.conditions, null, 2)}
                                        </pre>
                                </td>

                                <td className="border p-3">
                                    {conclusion}
                                </td>

                                <td className="border p-3">
                                    {rule.explanation}
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>

                </table>
            </div>

        </main>
    );
}
