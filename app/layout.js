
import Link from "next/link";
import { Utensils } from "lucide-react";
import "./globals.css";

export const metadata = {
  title: "Виртуальный официант",
  description: "Экспертная система помощи в выборе блюда для доставки."
};

export default function RootLayout({ children }) {
  return (
      <html lang="ru">

      <body className="flex min-h-screen flex-col">

      {/* Шапка сайта */}

      <header className="border-b border-[var(--border)]">

        <div className="container-main flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">

          <Link
              href="/"
              className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] text-white">
              <Utensils size={22} />
            </div>

            <span className="text-lg font-semibold">
                                Виртуальный официант
                            </span>

          </Link>

          <nav className="flex items-center gap-6 text-sm">

            <Link
                href="/#about"
                className="text-[var(--muted)] hover:text-[var(--accent)]"
            >
              О проекте
            </Link>

            <Link
                href="/consultation"
                className="font-medium text-[var(--accent)]"
            >
              Подобрать блюдо
            </Link>

          </nav>

        </div>

      </header>


      {/* Содержимое текущей страницы */}

      <div className="flex-1">
        {children}
      </div>


      {/* Подвал сайта */}

      <footer className="border-t border-[var(--border)]">

        <div className="container-main flex flex-wrap items-center justify-between gap-4 py-6">

          <div>
            <p className="font-semibold">
              Виртуальный официант
            </p>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Исследовательский прототип экспертной системы
            </p>
          </div>

          <p className="text-sm text-[var(--muted)]">
            Инженерия знаний
          </p>

        </div>

      </footer>

      </body>

      </html>
  );
}
