const express = require('express');
const path = require('path');

// Импорт маршрутов
const notesRoutes = require('./routes/notes.routes');
// Импорт middleware
const logger = require('./middleware/logger');

const app = express();

// Middleware для логирования (кастомный)
app.use(logger);

// Middleware для раздачи статики
app.use(express.static(path.join(__dirname, '../public')));

// Middleware для парсинга JSON
app.use(express.json());
// Для формы, если будет (необязательно, но для полноты)
app.use(express.urlencoded({ extended: true }));

// Подключение маршрутов
app.use('/api/notes', notesRoutes);

// Обработка 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;