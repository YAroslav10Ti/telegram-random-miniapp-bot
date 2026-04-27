

console.log(' Запускаю главный сервер...');

const express = require('express');
const path = require('path');
const app = express();
require('dotenv').config();

const PORT = process.env.PORT || 3000;

console.log(' Библиотеки подключены');


app.use(express.json());
console.log(' Настроен парсинг JSON');

app.use(express.static('public'));
console.log(' Папка public доступна как статическая');


const webhookRoutes = require('./routes/webhook');
app.use('/', webhookRoutes);
console.log(' Маршруты веб-хука подключены');

app.get('/', (req, res) => {
    console.log(' Кто-то зашел на главную страницу');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.use('*', (req, res) => {
    console.log(' Запрос к несуществующему маршруту:', req.originalUrl);
    res.status(404).send('Страница не найдена!');
});


app.use((err, req, res, next) => {
    console.error('💥 Ошибка сервера:', err);
    res.status(500).send('Что-то пошло не так!');
});


app.listen(PORT, () => {
    console.log('══════════════════════════════════════');
    console.log(' СЕРВЕР УСПЕШНО ЗАПУЩЕН!');
    console.log('══════════════════════════════════════');
    console.log(` Локальный адрес: http://localhost:${PORT}`);
    console.log(` Внешний адрес: https://твой-ngrok-адрес.ngrok-free.app`);
    console.log(' Сервер запущен в:', new Date().toLocaleString());
    console.log('══════════════════════════════════════');
});


process.on('SIGINT', () => {
    console.log('\n Сервер останавливается...');
    process.exit(0);
});

console.log(' Конфигурация сервера завершена');