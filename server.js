const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 8000;

//DataBase Connection
connectDB();

//Middleware
app.use(express.json());

//---------------------------->>>>>>
//Routes
//---------------------------->>>>>>

//Routes -> Authentication Routes
app.use('/api/auth', authRoutes);
app.use('/api', taskRoutes);

//Routes -> Server Routes
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});