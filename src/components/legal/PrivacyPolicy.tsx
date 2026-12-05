// components/legal/PrivacyPolicy.tsx
"use client";

import Container from "../Container";
import Link from "next/link";
import Menu from "../Menu";


export default function PrivacyPolicy() {
  return (
    <div>
      <Menu />
      <Container className="py-10 max-w-4xl">
        <div className="prose prose-lg max-w-none text-darkText">
          <h1 className="text-3xl font-bold mb-6">Политика конфиденциальности</h1>
          <p className="text-sm text-gray-500 mb-8">Дата последнего обновления: {new Date().toLocaleDateString("ru-RU")}</p>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">1. Общие положения</h2>
            <p>
              Настоящая Политика конфиденциальности действует в отношении всей информации, которую сайт
              «Рязанская молочная ферма Заокское» (далее — Сайт) может получить о Пользователе во время
              использования Сайта.
            </p>
            <p className="mt-2">
              Оператор персональных данных: <strong>Сидоров Валерий Иванович</strong> (самозанятый), ИНН{" "}
              <strong>623008623805</strong>.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">2. Какие данные мы собираем</h2>
            <p>Мы можем собирать следующие категории данных:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Контактные данные (имя, номер телефона, адрес электронной почты), которые вы указываете при оформлении заказа или обратной связи.</li>
              <li>Технические данные (IP-адрес, тип браузера, файлы cookie, данные о посещениях) — автоматически, с помощью сервиса Яндекс.Метрика.</li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">3. Цели обработки</h2>
            <p>Ваши данные используются исключительно для:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Обработки и доставки ваших заказов.</li>
              <li>Связи с вами по вопросам заказов.</li>
              <li>Улучшения работы Сайта и анализа статистики посещений (в обезличенном виде).</li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">4. Передача данных третьим лицам</h2>
            <p>
              Мы не продаём и не передаём ваши персональные данные третьим лицам, за исключением случаев,
              предусмотренных законодательством РФ, а также использования сервиса веб-аналитики
              Яндекс.Метрика (данные обрабатываются в соответствии с политикой ООО «Яндекс»).
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">5. Ваши права</h2>
            <p>
              Вы имеете право запросить информацию об обработке ваших данных, потребовать их уточнения,
              блокирования или уничтожения, а также отозвать согласие на обработку. Для этого свяжитесь с
              нами по телефону или электронной почте, указанным в разделе «Контакты» на Сайте.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">6. Файлы cookie</h2>
            <p>
              Подробная информация об использовании файлов cookie содержится в{" "}
              <Link href="/cookie" className="text-blue-600 hover:underline">
                Политике использования файлов cookie
              </Link>.
            </p>
          </section>

          <div className="mt-10 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Актуальная версия документа всегда доступна по адресу{" "}
              <Link href="/privacy" className="text-blue-600 hover:underline">
                /privacy
              </Link>.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}