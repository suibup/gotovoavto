# ГОТОВО — сайт автосервиса

React 18 + TypeScript + Vite + Tailwind CSS 4 + Framer Motion + Lucide.

## Запуск

```bash
npm install
npm run dev          # http://localhost:5173
```

## Сборка

```bash
npm run build        # результат в dist/
npm run preview      # локальная проверка сборки
```

Переменные окружения (см. `.env.example`):

| Переменная | Назначение |
|---|---|
| `SITE_URL` | Публичный адрес сайта → canonical, Open Graph, Schema.org. Без неё эти теги не выводятся. |
| `VITE_FORM_ENDPOINT` | URL вашего backend для заявок (POST JSON). Без неё форма передаёт заявку через WhatsApp. |

## Публикация

- **Netlify**: подключите репозиторий — `netlify.toml` уже настроен (`npm run build`, `dist`).
- **Vercel**: импортируйте проект — `vercel.json` уже настроен.
- В обоих случаях задайте `SITE_URL` в настройках окружения.

## Где что редактировать

| Что | Файл |
|---|---|
| Название, адрес, телефон, ссылка на Яндекс Карты, график, координаты, SEO, преимущества, меню | `src/data/company.ts` |
| Услуги (добавить объект в массив — карточка и пункт в форме появятся сами) | `src/data/services.ts` |
| Отзывы (только настоящие) | `src/data/reviews.ts` |
| Цвета и шрифты | `src/styles/index.css` (блок `@theme`) |
| Фотографии | `src/assets/`, подключить в `sections/Hero.tsx`, `components/Illustrations.tsx` |

Schema.org, title и description для поисковиков находятся в `index.html` — при смене телефона/адреса обновите и их.

## Структура

```
src/
  components/  Button, Header, Footer, Field, Reveal, ServiceModal, Illustrations…
  sections/    Hero, Advantages, Services, About, Booking, Reviews, Contacts
  pages/       Home
  context/     BookingContext (выбор услуги → форма)
  data/        company, services, reviews
  lib/         phone (маска/валидация), booking (WhatsApp/endpoint)
  styles/      index.css (Tailwind + тема)
  assets/      место для фото
```

## Что требует backend

1. **Приём заявок.** Сейчас без backend форма открывает WhatsApp с готовым текстом (в интерфейсе это написано прямо). Для настоящей отправки: поднимите endpoint (или сервис форм/Telegram-бот) и задайте `VITE_FORM_ENDPOINT`. Форма шлёт JSON: `name, phone, car, service, comment, website (honeypot), source, sentAt`.
2. Отзывы с Яндекса в реальном времени — только через API/прокси; сейчас добавляются вручную.
3. Антиспам (капча/rate-limit) и политика обработки персональных данных (152-ФЗ) — на стороне backend и юридических документов.

## Что запросить у владельца

- График работы (`schedule` в `company.ts`).
- Точные координаты или подтверждение, что встроенная Яндекс Карта показывает нужную организацию (`coords`).
- Собственные фото: фасад, мастерская, команда, работы.
- Перечень услуг и оборудования, цены или «от», сроки.
- Настоящие отзывы и согласие авторов на публикацию.
- Домен сайта (`SITE_URL`), email, мессенджеры/соцсети (WhatsApp-номер совпадает с основным — подтвердить).
- Подтверждённые факты для блока «О компании»: стаж, команда, марки, гарантии, сертификаты — только если владелец их подтвердит.
- Реквизиты и текст политики конфиденциальности.
