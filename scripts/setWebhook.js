
console.log('🔧 Начинаю настройку веб-хука...');

const axios = require('axios');


require('dotenv').config();

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBHOOK_URL = process.env.WEBHOOK_URL;

if (!BOT_TOKEN) {
    throw new Error('BOT_TOKEN is not set');
}

if (!WEBHOOK_URL) {
    throw new Error('WEBHOOK_URL is not set');
}

console.log(' Используемые настройки:');
console.log(`   Бот: ${BOT_TOKEN.substring(0, 10)}...`);
console.log(`   URL: ${WEBHOOK_URL}`);

async function getCurrentWebhookInfo() {
    try {
        console.log('\n Проверяю текущие настройки веб-хука...');
        
        const response = await axios.get(
            `https://api.telegram.org/bot${BOT_TOKEN}/getWebhookInfo`
        );
        
        const webhookInfo = response.data.result;
        
        console.log('══════════════════════════════════════');
        console.log(' ТЕКУЩИЕ НАСТРОЙКИ ВЕБ-ХУКА:');
        console.log('══════════════════════════════════════');
        console.log(` URL: ${webhookInfo.url || 'Не настроен'}`);
        console.log(` Работает: ${webhookInfo.has_custom_certificate ? 'Да' : 'Нет'}`);
        console.log(` Ожидающие сообщения: ${webhookInfo.pending_update_count}`);
        
        if (webhookInfo.last_error_message) {
            console.log(` Последняя ошибка: ${webhookInfo.last_error_message}`);
            console.log(` Была: ${new Date(webhookInfo.last_error_date * 1000).toLocaleString()}`);
        } else {
            console.log(' Ошибок нет');
        }
        console.log('══════════════════════════════════════');
        
        return webhookInfo;
        
    } catch (error) {
        console.error(' Ошибка при проверке веб-хука:');
        console.log(error.response?.data || error.message);
        return null;
    }
}

async function setupWebhook() {
    try {
        console.log('\n Настраиваю веб-хук...');
        console.log(` Отправляю запрос к Telegram...`);
        
        const response = await axios.get(
            `https://api.telegram.org/bot${BOT_TOKEN}/setWebhook?url=${WEBHOOK_URL}`
        );
        
        console.log('══════════════════════════════════════');
        console.log(' ВЕБ-ХУК УСПЕШНО НАСТРОЕН!');
        console.log('══════════════════════════════════════');
        console.log(` Ответ Telegram: ${response.data.description}`);
        console.log(` Результат: ${response.data.result ? 'Успешно' : 'Ошибка'}`);
        console.log(` URL: ${WEBHOOK_URL}`);
        console.log('══════════════════════════════════════');
        
        return true;
        
    } catch (error) {
        console.error(' ОШИБКА НАСТРОЙКИ ВЕБ-ХУКА:');
        console.log('══════════════════════════════════════');
        
        if (error.response) {
            console.log(' Ответ сервера:');
            console.log(error.response.data);
        } else {
            console.log(' Ошибка сети:', error.message);
        }
        
        console.log('══════════════════════════════════════');
        return false;
    }
}

async function deleteWebhook() {
    try {
        console.log('\n Удаляю веб-хук...');
        
        const response = await axios.get(
            `https://api.telegram.org/bot${BOT_TOKEN}/deleteWebhook`
        );
        
        console.log(' Веб-хук удален:', response.data.description);
        return true;
        
    } catch (error) {
        console.error(' Ошибка удаления веб-хука:');
        console.log(error.response?.data || error.message);
        return false;
    }
}

async function main() {
    console.log(' ЗАПУСК НАСТРОЙКИ TELEGRAM BOT');
    console.log('══════════════════════════════════════');
    
    // 1. Проверяем текущие настройки
    await getCurrentWebhookInfo();
    
    // 2. Настраиваем веб-хук
    const success = await setupWebhook();
    
    if (success) {
        console.log('\n⏳ Жду 2 секунды...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('\n🔎 Проверяем что веб-хук настроен корректно...');
        await getCurrentWebhookInfo();
        
        console.log('\n НАСТРОЙКА ЗАВЕРШЕНА!');
        console.log('══════════════════════════════════════');
        console.log('Теперь твой бот будет получать сообщения!');
        console.log('Попробуй написать ему /start в Telegram');
        console.log('══════════════════════════════════════');
    } else {
        console.log('\n Настройка не удалась. Проверь:');
        console.log('• Правильный ли токен бота?');
        console.log('• Работает ли ngrok?');
        console.log('• Доступен ли твой сервер?');
    }
}

main().catch(error => {
    console.error(' Критическая ошибка:', error);
});