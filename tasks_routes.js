const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const auth = require('./auth');
const store = require('./store');

// Get all tasks for user
router.get('/', auth, (req, res) => {
  const tasks = store.tasks

    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(tasks);
});

// Get task stats
router.get('/stats', auth, (req, res) => {
  const tasks = store.tasks;
  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
    overdue: tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done').length
  };
  res.json(stats);
});

// Create task
router.post('/', auth, (req, res) => {
  const { title, description, status, priority, dueDate, tags } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const task = {
    id: uuidv4(),
    userId: req.user.id,
    title,
    description: description || '',
    status: status || 'todo',
    priority: priority || 'medium',
    dueDate: dueDate || null,
    tags: tags || [],
    progress: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  store.tasks.push(task);
  res.status(201).json(task);
});

// Update task
router.put('/:id', auth, (req, res) => {
  const idx = store.tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });

  const allowed = ['title', 'description', 'status', 'priority', 'dueDate', 'tags', 'progress'];
  allowed.forEach(field => {
    if (req.body[field] !== undefined) store.tasks[idx][field] = req.body[field];
  });
  store.tasks[idx].updatedAt = new Date().toISOString();
  res.json(store.tasks[idx]);
});

// Delete task
router.delete('/:id', auth, (req, res) => {
  const idx = store.tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  store.tasks.splice(idx, 1);
  res.json({ message: 'Task deleted' });
});

// Bulk update status
router.patch('/bulk/status', auth, (req, res) => {
  const { ids, status } = req.body;
  const updated = [];
  ids.forEach(id => {
    const task = store.tasks.find(t => t.id === id && t.userId === req.user.id);
    if (task) { task.status = status; task.updatedAt = new Date().toISOString(); updated.push(task); }
  });
  res.json(updated);
});

module.exports = router;
