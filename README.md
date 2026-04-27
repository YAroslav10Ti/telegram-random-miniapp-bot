# Telegram Random Number Mini App Bot

Telegram-бот с Mini App для генерации случайных чисел.

Проект состоит из Node.js backend-сервера, Telegram webhook-обработчика и frontend Mini App, который открывается внутри Telegram.

---

## Функциональность

- Telegram bot на webhook
- Команды `/start`, `/help`, `/random`
- Генерация случайного числа в чате
- Кнопка для открытия Telegram Mini App
- Mini App с пользовательским интерфейсом
- Получение данных пользователя из Telegram WebApp
- Адаптация интерфейса под тему Telegram

---

## Технологии

- Node.js
- Express
- Axios
- Telegram Bot API
- Telegram WebApp API
- HTML
- CSS
- JavaScript
- ngrok для локального webhook-тестирования

---

## Структура проекта

```text
telegram-random-miniapp-bot/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── routes/
│   └── webhook.js
├── server.js
├── setWebhook.js
├── package.json
├── .env.example
├── .gitignore
└── README.md