// Middleware для проверки наличия полей при создании заметки
const validateNote = (req, res, next) => {
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ 
      message: 'Validation failed',
      errors: {
        title: !title ? 'Title is required' : null,
        content: !content ? 'Content is required' : null
      }
    });
  }
  
  if (title.length < 3) {
    return res.status(400).json({ 
      message: 'Validation failed',
      errors: { title: 'Title must be at least 3 characters long' }
    });
  }
  
  next(); // Передаем управление следующему middleware/контроллеру
};

module.exports = validateNote;