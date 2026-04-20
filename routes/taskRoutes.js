const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
    handleCreateTask,
    handleGetTask,
    handleUpdateTask,
    handleDeleteTask,
    handleToggleTask
} = require('../controllers/taskController');

console.log({ handleCreateTask,handleGetTask,handleUpdateTask,handleDeleteTask });
//Protected Routes
router.post('/tasks', authMiddleware, handleCreateTask);
router.get('/tasks', authMiddleware, handleGetTask);
router.put('/tasks/:id', authMiddleware, handleUpdateTask);
router.delete('/tasks/:id', authMiddleware, handleDeleteTask);
router.patch('/tasks/:id/toggle', authMiddleware, handleToggleTask)
module.exports = router;
