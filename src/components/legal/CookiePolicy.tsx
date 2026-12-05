// components/legal/CookiePolicy.tsx
"use client";

import Container from "../Container";
import Link from "next/link";
import Menu from "../Menu";

export default function CookiePolicy() {
  return (
    <div>
      <Menu />
      <Container className="py-10 max-w-4xl">
        <div className="prose prose-lg max-w-none text-darkText">
          <h1 className="text-3xl font-bold mb-6">Политика использования файлов cookie</h1>
          <p className="text-sm text-gray-500 mb-8">Дата последнего обновления: {new Date().toLocaleDateString("ru-RU")}</p>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">1. Что такое cookie</h2>
            <p>
              Cookie — это небольшие текстовые файлы, которые сохраняются в вашем браузере при посещении
              Сайта. Они помогают Сайту запоминать ваши действия и предпочтения (например, содержимое
              корзины) на определённое время, чтобы вам не приходилось вводить их заново.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">2. Какие cookie мы используем</h2>
            <p>На данном Сайте используются следующие категории файлов cookie:</p>

            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">Категория</th>
                    <th className="border p-2 text-left">Назначение</th>
                    <th className="border p-2 text-left">Срок</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">Технически необходимые</td>
                    <td className="border p-2">
                      Обеспечивают базовую работу Сайта (корзина, сессия, безопасность). Устанавливаются
                      без согласия на основании законного интереса оператора.
                    </td>
                    <td className="border p-2">До 1 года</td>
                  </tr>
                  <tr>
                    <td className="border p-2">Аналитические</td>
                    <td className="border p-2">
                      Собирают обезличенную статистику о посещениях (Яндекс.Метрика). Устанавливаются
                      только после получения вашего согласия через баннер.
                    </td>
                    <td className="border p-2">До 1 года</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">3. Согласие и управление</h2>
            <p>
              При первом посещении Сайта вам показывается баннер с запросом согласия на использование
              аналитических cookie. Вы можете принять или отклонить их.
            </p>
            <p className="mt-2">
              Вы также можете в любой момент удалить сохранённые cookie или запретить их установку в
              настройках вашего браузера. Обратите внимание: отключение технически необходимых cookie
              может нарушить работу Сайта (например, перестанет работать корзина).
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">4. Сторонние сервисы</h2>
            <p>
              Для сбора статистики используется сервис <strong>Яндекс.Метрика</strong>. Яндекс может
              устанавливать собственные cookie. Обработка данных осуществляется в соответствии с
              политикой конфиденциальности ООО «Яндекс».
            </p>
          </section>

          <div className="mt-8 pt-4 border-t text-sm text-gray-500">
            <p>
              Подробнее об обработке персональных данных — в{" "}
              <Link href="/privacy" className="text-blue-600 hover:underline">
                Политике конфиденциальности
              </Link>{" "}
              и{" "}
              <Link href="/soglasie" className="text-blue-600 hover:underline">
                Согласии на обработку
              </Link>.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}