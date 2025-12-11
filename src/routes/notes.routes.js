const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notes.controller');
const validateNote = require('../middleware/validateNote');

// GET /api/notes - все заметки (с query-параметром ?title=...)
router.get('/', notesController.getAllNotes);

// GET /api/notes/:id - одна заметка (работа с req.params)
router.get('/:id', notesController.getNoteById);

// POST /api/notes - создать заметку (используем middleware для валидации)
router.post('/', validateNote, notesController.createNote);

// PUT /api/notes/:id - обновить заметку
router.put('/:id', validateNote, notesController.updateNote);

// DELETE /api/notes/:id - удалить заметку
router.delete('/:id', notesController.deleteNote);

module.exports = router;