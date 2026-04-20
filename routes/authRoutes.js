const express = require('express');
const router = express.Router();
const { handleUserRegister,
    handleUserLogin
 } = require('../controllers/authController');

// Register Route
router.post('/register', handleUserRegister);

//login Route
router.post('/login', handleUserLogin);


module.exports = router;