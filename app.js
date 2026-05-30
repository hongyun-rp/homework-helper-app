const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// In-memory array for homework tasks
let homeworkTasks = [
  { id: 1, title: 'Algebra Worksheet', subject: 'Math', dueDate: 'Monday', completed: false },
  { id: 2, title: 'History Reading', subject: 'History', dueDate: 'Wednesday', completed: false },
  { id: 3, title: 'Science Lab Report', subject: 'Science', dueDate: 'Friday', completed: false }
];

let nextId = 4;

// Home page
app.get('/', (req, res) => {
  res.render('home');
});

// Add homework form page
app.get('/add', (req, res) => {
  res.render('add');
});

// Handle add homework form submission
app.post('/add', (req, res) => {
  const { title, subject, dueDate } = req.body;

  if (title && subject && dueDate) {
    homeworkTasks.push({
      id: nextId++,
      title,
      subject,
      dueDate,
      completed: false
    });
  }

  res.redirect('/list');
});

// Homework list page
app.get('/list', (req, res) => {
  const incompleteTasks = homeworkTasks.filter(task => !task.completed);
  res.render('list', { tasks: incompleteTasks });
});

// Mark a task as completed
app.post('/complete/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const task = homeworkTasks.find(item => item.id === taskId);

  if (task) {
    task.completed = true;
  }

  res.redirect('/list');
});

// Delete a task
app.post('/delete/:id', (req, res) => {
  const taskId = Number(req.params.id);
  homeworkTasks = homeworkTasks.filter(task => task.id !== taskId);
  res.redirect('/list');
});

// Completed tasks page
app.get('/completed', (req, res) => {
  const completedTasks = homeworkTasks.filter(task => task.completed);
  res.render('completed', { tasks: completedTasks });
});

app.listen(PORT, () => {
  console.log(`Homework Helper app is running at http://localhost:${PORT}`);
});
