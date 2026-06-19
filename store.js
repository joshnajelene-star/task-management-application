// In-memory data store (replace with MongoDB/PostgreSQL in production)
const { v4: uuidv4 } = require('uuid');

const store = {
  users: [],
  tasks: [
  {
    id: uuidv4(),
    title: 'Design landing page wireframes',
    description: 'Create low-fi mockups for home, features and pricing sections.',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-06-25',
    tags: ['design', 'ui'],
    progress: 0,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing.',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-06-18',
    tags: ['devops'],
    progress: 0,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: 'Build REST API endpoints',
    description: 'Implement auth and tasks CRUD APIs.',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-06-21',
    tags: ['backend', 'api'],
    progress: 65,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: 'Mobile responsive layout',
    description: 'Fix breakpoints and sidebar collapse.',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-06-22',
    tags: ['frontend'],
    progress: 40,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: 'User authentication flow',
    description: 'JWT authentication completed.',
    status: 'done',
    priority: 'medium',
    dueDate: '2026-06-16',
    tags: ['auth', 'jwt'],
    progress: 100,
    createdAt: new Date().toISOString()
  }
],
  comments: []
};

// Seed a demo user
const bcrypt = require('bcryptjs');
const salt = bcrypt.genSaltSync(10);
store.users.push({
  id: uuidv4(),
  name: 'Demo User',
  email: 'demo@taskflow.com',
  password: bcrypt.hashSync('demo1234', salt),
  avatar: 'DU',
  createdAt: new Date().toISOString()
});

module.exports = store;
