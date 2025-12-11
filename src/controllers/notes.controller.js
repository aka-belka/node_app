const fs = require('fs').promises;
const path = require('path');

const notesPath = path.join(__dirname, '../data/notes.json');

// Вспомогательная функция для чтения/записи файла
const readNotesFromFile = async () => {
  const data = await fs.readFile(notesPath, 'utf-8');
  return JSON.parse(data);
};

const writeNotesToFile = async (notes) => {
  await fs.writeFile(notesPath, JSON.stringify(notes, null, 2));
};

// Получить все заметки (с поддержкой query-параметра для фильтрации)
const getAllNotes = async (req, res) => {
  try {
    let notes = await readNotesFromFile();
    
    // Пример работы с req.query: фильтрация по заголовку
    if (req.query.title) {
      const searchTitle = req.query.title.toLowerCase();
      notes = notes.filter(note => note.title.toLowerCase().includes(searchTitle));
    }
    
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Error reading notes', error: error.message });
  }
};

// Получить одну заметку по ID
const getNoteById = async (req, res) => {
  try {
    const notes = await readNotesFromFile();
    const note = notes.find(n => n.id === parseInt(req.params.id));
    
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: 'Error reading note', error: error.message });
  }
};

// Создать новую заметку
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }
    
    const notes = await readNotesFromFile();
    const newNote = {
      id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1,
      title,
      content,
      createdAt: new Date().toISOString()
    };
    
    notes.push(newNote);
    await writeNotesToFile(notes);
    
    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ message: 'Error creating note', error: error.message });
  }
};

// Обновить заметку
const updateNote = async (req, res) => {
  try {
    const notes = await readNotesFromFile();
    const noteIndex = notes.findIndex(n => n.id === parseInt(req.params.id));
    
    if (noteIndex === -1) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    const { title, content } = req.body;
    const updatedNote = {
      ...notes[noteIndex],
      title: title || notes[noteIndex].title,
      content: content || notes[noteIndex].content,
      updatedAt: new Date().toISOString()
    };
    
    notes[noteIndex] = updatedNote;
    await writeNotesToFile(notes);
    
    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: 'Error updating note', error: error.message });
  }
};

// Удалить заметку
const deleteNote = async (req, res) => {
  try {
    let notes = await readNotesFromFile();
    const initialLength = notes.length;
    
    notes = notes.filter(n => n.id !== parseInt(req.params.id));
    
    if (notes.length === initialLength) {
      return res.status(404).json({ message: 'Note not found' });
    }
    
    await writeNotesToFile(notes);
    res.status(204).send(); // No Content
  } catch (error) {
    res.status(500).json({ message: 'Error deleting note', error: error.message });
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};