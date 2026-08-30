import express from 'express';
import cors from 'cors';
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

const tasks = [
  { id: 1,
    title: 'Review Responsive Grid Concepts',
    subject: 'Web Development',
    priority: 'High',
    date: '2026-08-28',
    completed: false }
];

app.get('/api/tasks', (req, res) => {
 res.status(200).json({
    success:true,
    data:tasks,
 });
});

app.post('/api/tasks', (req, res) => {
  const { title, subject, priority, date, completed } = req.body;

  if(!title || typeof  title !== 'string' || !title.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Title is required and must be a non-empty string',
    });
  }
  if(!subject || !date){
    return res.status(400).json({
      success: false,
      error: 'Subject and date are required',
    });
  }

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    subject,
    priority: priority || 'Medium',
    date,
    completed: false
  };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        data: newTask
    });
});

app.put('/api/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find(task => task.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: 'Task not found',
    });
  } // <--- Notice the closing curly brace RIGHT HERE

  if (req.body.completed !== undefined) {
    task.completed = Boolean(req.body.completed);
  }
  if (req.body.title) {
    task.title = req.body.title.trim();
  }
  if (req.body.subject) {
    task.subject = req.body.subject;
  }
  if (req.body.date) {
    task.date = req.body.date;
  }
  if (req.body.priority) {
    task.priority = req.body.priority;
  }

  res.status(200).json({
    success: true,
    data: task
  });
});


app.delete('/api/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const taskIndex = tasks.findIndex(task => task.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  tasks.splice(taskIndex, 1);

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully'
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});