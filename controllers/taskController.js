const Task = require('../models/task');

//Create Task
const handleCreateTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        const task = new Task({
            title,
            description,
            user: req.user.id
        });

        await task.save();
        return res.status(200).json({
            success: true,
            task
        });
    } catch (error) {
        res.status(500).json({
            sucess: false,
            message: "Internal Server Error"
        })
    }
};

//GET all tasks for Logged-in User
const handleGetTask = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        return res.status(200).json({
            success: true,
            tasks
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

//Update Tasks
const handleUpdateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTask = await Task.findOneAndUpdate(
            { _id: id, user: req.user.id },
            req.body,
            { new: true }
        );

        if(!updatedTask) {
            return res.status(404).json({
                success: false,
                message: 'Task Not Found'
            });
        }

        return res.status(200).json({
            success: true,
            task: updatedTask
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

//Delete Task
const handleDeleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await Task.findOneAndDelete({ _id: id, user: req.user.id });

        if(!deletedTask) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Task deleted Successfully'
        });

    }catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
};

//Toggle Task Completion
const handleToggleTask = async (req, res) => {
    try {
        const { id } = req.params;

        //Find Task belonging to loging user
        const task = await Task.findOne({
            _id: id,
            user: req.user.id
        });
        if(!task) {
            return res(404).json({
                success: false,
                message: "Task not found"
            });
        }

        //flip the complete status
        task.completed = !task.completed;
        await task.save();

        return res.status(201).json({
            success: true,
            task
        });


    }catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
}

module.exports = {
    handleCreateTask,
    handleGetTask,
    handleUpdateTask,
    handleDeleteTask,
    handleToggleTask
}