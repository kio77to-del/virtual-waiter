import { runConsultationTests } from "@/tests/consultationTests";

export default function InferencePage() {
    const { results, coveredRules, coveredDishes } = runConsultationTests();
    const passed = results.filter(result => result.passed).length;

    return (
        <main className="container-main py-12">
            <h1 className="mb-4 text-4xl font-bold">Проверка экспертной системы</h1>
            <p className="mb-2 text-xl font-semibold">Пройдено тестов: {passed} из {results.length}</p>
            <p className="mb-6 text-[var(--muted)]">Достигнуто правил: {coveredRules} из 35. Блюд: {coveredDishes} из 10.</p>
            <div className="surface-card overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#eee5d9]">
                        <tr>
                            <th className="p-4">Тест</th><th className="p-4">Ожидание</th>
                            <th className="p-4">Результат</th><th className="p-4">Цепочка</th><th className="p-4">Статус</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.map((result, index) => (
                            <tr key={index} className="border-t border-[var(--border)]">
                                <td className="p-4 font-medium">{result.name}</td>
                                <td className="p-4">{result.expected}</td>
                                <td className="p-4">{result.actual}</td>
                                <td className="p-4">{result.chain}</td>
                                <td className={result.passed ? "p-4 font-semibold text-green-700" : "p-4 font-semibold text-red-700"}>
                                    {result.passed ? "Пройден" : "Ошибка"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
