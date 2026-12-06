
import { dishes } from "@/knowledge/dishes";

export default function Home() {
  return (
      <main className="min-h-screen bg-gray-100 p-8 text-gray-900">
        <h1 className="mb-2 text-3xl font-bold">
          Виртуальный официант
        </h1>

        <p className="mb-6 text-gray-600">
          Количество блюд в базе знаний: {dishes.length}
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white text-left">
            <thead className="bg-gray-200">
            <tr>
              <th className="border p-3">ID</th>
              <th className="border p-3">Блюдо</th>
              <th className="border p-3">Сытность</th>
              <th className="border p-3">Тяжесть</th>
              <th className="border p-3">Температура</th>
              <th className="border p-3">Стоимость</th>
              <th className="border p-3">Вкус</th>
              <th className="border p-3">Консистенция</th>
              <th className="border p-3">Новизна</th>
              <th className="border p-3">Доставка</th>
            </tr>
            </thead>

            <tbody>
            {dishes.map((dish) => (
                <tr key={dish.id}>
                  <td className="border p-3">{dish.id}</td>
                  <td className="border p-3">{dish.name}</td>
                  <td className="border p-3">{dish.satiety}</td>
                  <td className="border p-3">{dish.heaviness}</td>
                  <td className="border p-3">{dish.temperature}</td>
                  <td className="border p-3">{dish.price}</td>
                  <td className="border p-3">{dish.taste.join(", ")}</td>
                  <td className="border p-3">{dish.consistency}</td>
                  <td className="border p-3">{dish.novelty}</td>
                  <td className="border p-3">{dish.delivery}</td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
      </main>
  );
}
