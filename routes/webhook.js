
console.log('📞 Загружаю обработчик сообщений...');

const express = require('express');
const axios = require('axios');
const router = express.Router();


require('dotenv').config();

const BOT_TOKEN = process.env.BOT_TOKEN;
const MINI_APP_URL = process.env.MINI_APP_URL;

if (!BOT_TOKEN) {
    throw new Error('BOT_TOKEN is not set');
}

if (!MINI_APP_URL) {
    throw new Error('MINI_APP_URL is not set');
}
console.log(' Токен бота настроен');

router.post('/webhook', (req, res) => {
    console.log(' Получено сообщение от Telegram');
    
    const message = req.body.message;
    
    if (message && message.text) {
        handleMessage(message);
    }
    
    res.sendStatus(200);
    console.log(' Telegram получил ответ "OK"');
});

async function handleMessage(message) {
    const chatId = message.chat.id;
    const text = message.text;
    
    console.log(` Пользователь ${chatId} написал: "${text}"`);
    
    if (text === '/start') {
        await sendWelcomeMessage(chatId);
    } else if (text === '/help') {
        await sendHelpMessage(chatId);
    } else if (text === '/random') {
        await sendRandomNumber(chatId);
    } else {
        await sendEchoMessage(chatId, text);
    }
}

async function sendWelcomeMessage(chatId) {
    console.log(` Отправляю приветствие пользователю ${chatId}`);
    
    await sendMessage(chatId, 
        'Я бот для Генератора Случайных Чисел!\n\n' +
        'Что я умею:\n' +
        '• /start - показать это сообщение\n' +
        '• /help - помощь\n' +
        '• /random - сгенерировать случайное число\n' +
        '• Просто напиши что-нибудь - я повторю!\n\n' +
        'Нажми кнопку ниже чтобы открыть Mini App:',
        {
            reply_markup: {
                inline_keyboard: [[
                    {
                        text: ' Открыть Генератор Чисел',
                        web_app: { url: MINI_APP_URL }
                    }
                ]]
            }
        }
    );
}

async function sendHelpMessage(chatId) {
    console.log(` Отправляю справку пользователю ${chatId}`);
    
    await sendMessage(chatId,
        ' Помощь по боту:\n\n' +
        'Это бот для Генератора Случайных Чисел.\n' +
        'Открой Mini App чтобы генерировать числа в красивом интерфейсе!\n\n' +
        'Команды:\n' +
        '/start - начать работу\n' +
        '/help - эта справка\n' +
        '/random - случайное число в чате'
    );
}

async function sendRandomNumber(chatId) {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(` Генерирую число ${randomNumber} для пользователя ${chatId}`);
    
    await sendMessage(chatId, 
        ` Ваше случайное число: ${randomNumber}\n\n` +
        'Хотите больше возможностей? Откройте Mini App!',
        {
            reply_markup: {
                inline_keyboard: [[
                    {
                        text: ' Открыть Генератор',
                        web_app: { url: MINI_APP_URL }
                    }
                ]]
            }
        }
    );
}

async function sendEchoMessage(chatId, text) {
    console.log(` Повторяю сообщение пользователю ${chatId}`);
    
    await sendMessage(chatId, 
        `Вы написали: "${text}"\n\n` +
        'Используйте /help чтобы узнать что я умею!'
    );
}

async function sendMessage(chatId, text, options = {}) {
    try {
        console.log(` Отправляю сообщение пользователю ${chatId}`);
        
        // Отправляем сообщение через API Telegram
        await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            chat_id: chatId,
            text: text,
            parse_mode: 'HTML',
            ...options
        });
        
        console.log(` Сообщение успешно отправлено пользователю ${chatId}`);
    } catch (error) {
        console.error(` Ошибка отправки пользователю ${chatId}:`, error.message);
    }
}

module.exports = router;

console.log(' Обработчик сообщений готов к работе!');